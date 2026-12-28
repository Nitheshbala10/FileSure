
function hexToRgb(
  hex: string
): [number, number, number] {

  const value = hex.replace(/^#/, "");

  if (!/^[0-9a-fA-F]{6}$/.test(value)) {

    throw new Error(
      "Invalid hexadecimal color"
    );

  }

  return [

    parseInt(value.slice(0, 2), 16),

    parseInt(value.slice(2, 4), 16),

    parseInt(value.slice(4, 6), 16),

  ];
}

function linearize(
  channel: number
): number {

  const normalized = channel / 255;

  return normalized <= 0.04045

    ? normalized / 12.92

    : Math.pow(
        (normalized + 0.055) / 1.055,
        2.4
      );
}

export function relativeLuminance(
  hex: string
): number {

  const [red, green, blue] =
    hexToRgb(hex).map(linearize);

  return (

    0.2126 * red +

    0.7152 * green +

    0.0722 * blue

  );
}

export function contrastRatio(
  foreground: string,
  background: string
): number {

  const foregroundLuminance =
    relativeLuminance(foreground);

  const backgroundLuminance =
    relativeLuminance(background);

  const lighter = Math.max(
    foregroundLuminance,
    backgroundLuminance
  );

  const darker = Math.min(
    foregroundLuminance,
    backgroundLuminance
  );

  return (
    (lighter + 0.05) /
    (darker + 0.05)
  );
}

export function passesAA(
  foreground: string,
  background: string,
  largeText = false
): boolean {

  const minimum =
    largeText ? 3 : 4.5;

  return contrastRatio(
    foreground,
    background
  ) >= minimum;
}
