
export interface SearchMetrics {
  precision: number;
  recall: number;
  f1: number;
  reciprocalRank: number;
  truePositives: number;
  falsePositives: number;
  falseNegatives: number;
}

export function calculateSearchMetrics(
  retrievedIds: readonly string[],
  relevantIds: readonly string[]
): SearchMetrics {

  const retrieved = [...new Set(retrievedIds)];

  const relevant = new Set(relevantIds);

  const truePositives = retrieved.filter(
    id => relevant.has(id)
  ).length;

  const falsePositives =
    retrieved.length - truePositives;

  const falseNegatives =
    relevant.size - truePositives;

  const precision =
    retrieved.length === 0
      ? 0
      : truePositives / retrieved.length;

  const recall =
    relevant.size === 0
      ? 0
      : truePositives / relevant.size;

  const f1 =
    precision + recall === 0
      ? 0
      : (
          2 * precision * recall
        ) / (precision + recall);

  const firstRelevantIndex =
    retrieved.findIndex(
      id => relevant.has(id)
    );

  const reciprocalRank =
    firstRelevantIndex === -1
      ? 0
      : 1 / (firstRelevantIndex + 1);

  return {
    precision,
    recall,
    f1,
    reciprocalRank,
    truePositives,
    falsePositives,
    falseNegatives,
  };
}

export function precisionAtK(
  retrievedIds: readonly string[],
  relevantIds: readonly string[],
  k: number
): number {

  if (!Number.isSafeInteger(k) || k <= 0) {
    throw new Error("Invalid ranking cutoff");
  }

  const relevant = new Set(relevantIds);

  const topResults =
    [...new Set(retrievedIds)].slice(0, k);

  const relevantCount = topResults.filter(
    id => relevant.has(id)
  ).length;

  return relevantCount / k;
}

export function meanReciprocalRank(
  reciprocalRanks: readonly number[]
): number {

  if (reciprocalRanks.length === 0) {
    return 0;
  }

  if (
    reciprocalRanks.some(
      value =>
        !Number.isFinite(value) ||
        value < 0 ||
        value > 1
    )
  ) {
    throw new Error(
      "Invalid reciprocal rank"
    );
  }

  return reciprocalRanks.reduce(
    (sum, value) => sum + value,
    0
  ) / reciprocalRanks.length;
}
