import Replicate from "replicate";

let _replicate: Replicate | null = null;

export const replicate = new Proxy({} as Replicate, {
  get(_, prop) {
    if (!_replicate) {
      _replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN! });
    }
    return (_replicate as any)[prop];
  },
});
