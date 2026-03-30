import { LoopsClient } from "loops";

let _loops: LoopsClient | null = null;

export const loops = new Proxy({} as LoopsClient, {
  get(_, prop) {
    if (!_loops) {
      _loops = new LoopsClient(process.env.LOOPS_API_KEY!);
    }
    return (_loops as any)[prop];
  },
});
