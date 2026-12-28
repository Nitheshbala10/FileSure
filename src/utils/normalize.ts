
export function normalizeText(
  value: string | null | undefined
): string {

  return (value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

const ABBREVIATIONS: Record<string, string> = {
  pvt: "private",
  ltd: "limited",
  co: "company",
  corp: "corporation",
  llp: "limited liability partnership",
};

export function normalizeCompanyName(
  value: string | null | undefined
): string {

  return normalizeText(value)

    .replace(/&/g, " and ")

    .replace(/[^\p{L}\p{N}\s]/gu, " ")

    .replace(
      /\b(pvt|ltd|co|corp|llp)\b/g,
      abbreviation => ABBREVIATIONS[abbreviation]
    )

    .replace(/\s+/g, " ")

    .trim();
}

export function normalizeCompanyNumber(
  value: string | null | undefined
): string {

  return normalizeText(value)
    .replace(/[\s-]+/g, "");
}
