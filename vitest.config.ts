
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  test: {
    environment: "node",

    setupFiles: [
      "./src/tests/setup.ts",
    ],

    include: [
      "src/**/*.test.ts",
      "src/**/*.test.tsx",
    ],

    clearMocks: true,

    restoreMocks: true,

    coverage: {
      provider: "v8",

      reporter: [
        "text",
        "html",
        "json-summary",
      ],

      reportsDirectory: "./coverage",

      include: [
        "src/**/*.{ts,tsx}",
      ],

      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/tests/**",
        "src/benchmarks/**",
        "src/**/*.d.ts",
        "src/main.tsx",
      ],

      thresholds: {
        lines: 80,
        statements: 80,
        functions: 75,
        branches: 70,
      },
    },
  },
});
