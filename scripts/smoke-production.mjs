import assert from "node:assert/strict";

const deploymentUrl = process.argv[2];

if (!deploymentUrl) {
  console.error("Usage: npm run test:production -- <deployment-url>");
  process.exit(1);
}

async function runSmokeTests() {
  const baseUrl = new URL(deploymentUrl);

  assert.ok(
    ["http:", "https:"].includes(baseUrl.protocol),
    "Invalid deployment URL"
  );

  console.log("\nFileSure Production Smoke Tests");
  console.log("Deployment:", baseUrl.href);
  console.log("----------------------------------------");

  const results = [];

  async function test(name, callback) {
    try {
      await callback();
      results.push({ name, passed: true });
      console.log("[PASS]", name);
    } catch (error) {
      results.push({ name, passed: false });
      console.error("[FAIL]", name);
      console.error("       ", error.message);
    }
  }

  const request = (path) =>
    fetch(new URL(path, baseUrl), {
      signal: AbortSignal.timeout(15000),
    });

  let homepage;
  let html = "";
  let dataset;
  let csv = "";

  await test("Homepage is accessible", async () => {
    homepage = await request("/");
    assert.equal(homepage.status, 200);
    html = await homepage.text();
  });

  await test("Homepage returns HTML", async () => {
    assert.ok(homepage, "Homepage request failed");
    assert.match(
      homepage.headers.get("content-type") ?? "",
      /text\/html/i
    );
  });

  await test("React root element exists", async () => {
    assert.match(html, /id=["']root["']/);
  });

  await test("Production JavaScript is accessible", async () => {
    const scripts = [
      ...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi),
    ];

    assert.ok(scripts.length > 0, "No JavaScript bundle found");

    for (const script of scripts) {
      const response = await request(script[1]);
      assert.equal(response.status, 200);
      assert.match(
        response.headers.get("content-type") ?? "",
        /javascript|ecmascript/i
      );
    }
  });

  await test("Company CSV dataset is accessible", async () => {
    dataset = await request("/data/companies.csv");
    assert.equal(dataset.status, 200);
    csv = await dataset.text();
    assert.ok(csv.trim().length > 0);
  });

  await test("Company dataset contains required columns", async () => {
    const requiredColumns = [
      "company_number",
      "name",
      "old_name",
      "state",
      "incorporated",
      "status",
      "paid_up_capital_inr",
    ];

    const headers = csv
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)[0]
      .split(",")
      .map((column) => column.trim().replace(/^"|"$/g, ""));

    for (const column of requiredColumns) {
      assert.ok(
        headers.includes(column),
        `Missing CSV column: ${column}`
      );
    }
  });

  await test("Company dataset contains records", async () => {
    const rows = csv.split(/\r?\n/).filter((row) => row.trim());
    assert.ok(rows.length > 1, "Dataset has no company records");
  });

  await test("Favicon is accessible", async () => {
    const response = await request("/favicon.svg");
    assert.equal(response.status, 200);
    assert.match(
      response.headers.get("content-type") ?? "",
      /image\/svg\+xml/i
    );
  });

  await test("X-Content-Type-Options security header", async () => {
    assert.equal(
      homepage?.headers.get("x-content-type-options"),
      "nosniff"
    );
  });

  await test("X-Frame-Options security header", async () => {
    assert.equal(
      homepage?.headers.get("x-frame-options")?.toUpperCase(),
      "DENY"
    );
  });

  await test("Referrer-Policy security header", async () => {
    assert.equal(
      homepage?.headers.get("referrer-policy"),
      "strict-origin-when-cross-origin"
    );
  });

  await test("Permissions-Policy security header", async () => {
    assert.ok(
      homepage?.headers.get("permissions-policy"),
      "Permissions-Policy header is missing"
    );
  });

  const passed = results.filter((result) => result.passed).length;
  const failed = results.length - passed;

  console.log("\n========================================");
  console.log("PRODUCTION SMOKE TEST SUMMARY");
  console.log("========================================");
  console.log("Total tests:", results.length);
  console.log("Passed:", passed);
  console.log("Failed:", failed);
  console.log(
    "Success rate:",
    ((passed / results.length) * 100).toFixed(2) + "%"
  );

  if (failed > 0) {
    console.error("\nProduction smoke tests failed.");
    process.exitCode = 1;
  } else {
    console.log("\nAll production smoke tests passed.");
  }
}

runSmokeTests().catch((error) => {
  console.error("Production verification failed:", error.message);
  process.exitCode = 1;
});
