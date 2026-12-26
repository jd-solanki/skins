import { PNG } from "pngjs";

const CHANNEL_TOLERANCE = 8;

/**
 * Finds the pixels no antialiasing explains. The two apps draw the same icon as an SVG and as
 * a mask, which shades its edges differently, so a pixel only counts when its colour falls
 * outside the range of colours around the same spot in the other image.
 */
export function comparePixels(reference: PNG, skinned: PNG): { count: number; diff: PNG } {
  const { width, height } = reference;
  if (skinned.width !== width || skinned.height !== height) {
    throw new Error("The screenshots have different sizes");
  }
  const diff = new PNG({ width, height });
  let count = 0;
  const referencePixels = new Uint32Array(reference.data.buffer, reference.data.byteOffset);
  const skinnedPixels = new Uint32Array(skinned.data.buffer, skinned.data.byteOffset);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = y * width + x;
      const differs =
        referencePixels[index] !== skinnedPixels[index] &&
        (!isWithinSurroundings(reference, skinned, x, y) ||
          !isWithinSurroundings(skinned, reference, x, y));
      if (differs) count++;
      if (differs) diff.data.set([255, 0, 0, 255], index * 4);
    }
  }
  return { count, diff };
}

function isWithinSurroundings(image: PNG, other: PNG, x: number, y: number) {
  return [0, 1, 2].every((channel) => {
    const value = image.data[(y * image.width + x) * 4 + channel]!;
    let lowest = 255;
    let highest = 0;
    for (let ny = Math.max(0, y - 1); ny <= Math.min(other.height - 1, y + 1); ny++) {
      for (let nx = Math.max(0, x - 1); nx <= Math.min(other.width - 1, x + 1); nx++) {
        const neighbour = other.data[(ny * other.width + nx) * 4 + channel]!;
        lowest = Math.min(lowest, neighbour);
        highest = Math.max(highest, neighbour);
      }
    }
    return value >= lowest - CHANNEL_TOLERANCE && value <= highest + CHANNEL_TOLERANCE;
  });
}
