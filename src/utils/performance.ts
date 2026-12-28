
export interface PerformanceStatistics {
  iterations: number;
  average: number;
  median: number;
  p95: number;
  minimum: number;
  maximum: number;
}

export function calculateStatistics(
  samples: number[]
): PerformanceStatistics {

  if (samples.length === 0) {

    throw new Error(
      "Performance samples cannot be empty"
    );

  }

  if (
    samples.some(
      value =>
        !Number.isFinite(value) ||
        value < 0
    )
  ) {

    throw new Error(
      "Invalid performance sample"
    );

  }

  const sorted = [...samples].sort(
    (a, b) => a - b
  );

  const count = sorted.length;

  const middle = Math.floor(count / 2);

  const median =
    count % 2 === 0

      ? (
          sorted[middle - 1] +
          sorted[middle]
        ) / 2

      : sorted[middle];

  const average =
    sorted.reduce(
      (sum, value) => sum + value,
      0
    ) / count;

  const p95Index =
    Math.ceil(count * 0.95) - 1;

  return {

    iterations: count,

    average,

    median,

    p95: sorted[p95Index],

    minimum: sorted[0],

    maximum: sorted[count - 1],

  };
}

export function measureOperation<T>(
  operation: () => T
): {
  result: T;
  duration: number;
} {

  const start = performance.now();

  const result = operation();

  const duration =
    performance.now() - start;

  return {
    result,
    duration,
  };
}
