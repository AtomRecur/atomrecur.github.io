export interface PointCloud {
  positions: Float32Array;
  colors?: Uint8Array;
  pointCount: number;
  /** Present when a worker has already measured the cloud. */
  sphere?: { center: [number, number, number]; radius: number };
}

/** The same sphere three.js computes for a geometry: centre of the box, largest distance from it. */
export function boundingSphere(p: Float32Array): NonNullable<PointCloud["sphere"]> {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < p.length; i += 3) for (let a = 0; a < 3; a++) {
    const v = p[i + a];
    if (v < min[a]) min[a] = v;
    if (v > max[a]) max[a] = v;
  }
  const cx = (min[0] + max[0]) * .5, cy = (min[1] + max[1]) * .5, cz = (min[2] + max[2]) * .5;
  let far = 0;
  for (let i = 0; i < p.length; i += 3) {
    const dx = cx - p[i], dy = cy - p[i + 1], dz = cz - p[i + 2];
    far = Math.max(far, dx * dx + dy * dy + dz * dz);
  }
  return { center: [cx, cy, cz], radius: Math.sqrt(far) };
}

/** Decode measured points; RGB is lossless and XYZ uses bounded quantization. */
export function decodePointCloud(buffer: ArrayBuffer): PointCloud {
  const view = new DataView(buffer);
  if (buffer.byteLength < 36 || view.getUint32(0, true) !== 0x31435056) {
    throw new Error("Invalid point-cloud header");
  }
  const pointCount = view.getUint32(4, true);
  const flags = view.getUint32(8, true);
  if (!pointCount || pointCount > 2_000_000 || (flags & ~15) || ((flags & 8) && !(flags & 1))) {
    throw new Error("Invalid point-cloud format");
  }
  const hasColors = !!(flags & 1);
  const expected = 36 + pointCount * (hasColors ? 9 : 6);
  if (buffer.byteLength !== expected) throw new Error("Incomplete point-cloud download");
  const positions = new Float32Array(pointCount * 3);
  const bytes = new Uint8Array(buffer);
  for (let axis = 0; axis < 3; axis++) {
    const origin = view.getFloat32(12 + axis * 4, true);
    const step = view.getFloat32(24 + axis * 4, true);
    if (!Number.isFinite(origin) || !Number.isFinite(step) || step < 0) {
      throw new Error("Invalid point-cloud coordinates");
    }
    let value = 0;
    const offset = 36 + axis * pointCount * 2;
    for (let i = 0; i < pointCount; i++) {
      // Packed clouds group low/high bytes separately for better gzip locality.
      // Keep the original word layout readable for cached VPC1 assets.
      const encoded = flags & 4
        ? bytes[offset + i] | (bytes[offset + pointCount + i] << 8)
        : view.getUint16(offset + i * 2, true);
      value = flags & 2 ? (value + encoded) & 65535 : encoded;
      positions[i * 3 + axis] = origin + value * step;
    }
  }
  let colors: Uint8Array | undefined;
  if (hasColors) {
    const offset = 36 + pointCount * 6;
    if (flags & 8) {
      colors = new Uint8Array(pointCount * 3);
      // Planar (R-G, G, B-G) is an exactly reversible byte transform.
      for (let i = 0; i < pointCount; i++) {
        const green = bytes[offset + pointCount + i];
        colors[i * 3] = bytes[offset + i] + green;
        colors[i * 3 + 1] = green;
        colors[i * 3 + 2] = bytes[offset + pointCount * 2 + i] + green;
      }
    } else colors = bytes.slice(offset);
  }
  return { positions, pointCount, colors };
}
