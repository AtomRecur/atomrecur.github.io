import { boundingSphere, decodePointCloud } from "./pointCloud";

// Typed for a worker scope without pulling the whole WebWorker library into the page's types.
const scope = self as unknown as { onmessage: ((event: MessageEvent<{ id: number; buffer: ArrayBuffer }>) => void) | null; postMessage: (message: unknown, transfer?: Transferable[]) => void };
scope.onmessage = ({ data: { id, buffer } }) => {
  try {
    const cloud = decodePointCloud(buffer);
    cloud.sphere = boundingSphere(cloud.positions);
    scope.postMessage({ id, cloud }, [cloud.positions.buffer as ArrayBuffer, ...(cloud.colors ? [cloud.colors.buffer as ArrayBuffer] : [])]);
  } catch (error) {
    scope.postMessage({ id, error: String(error) });
  }
};
