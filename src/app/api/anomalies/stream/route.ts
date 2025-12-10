import { NextResponse } from "next/server";
import {
  ensureAnomalySimulation,
  getAnomalyEmitter,
} from "@/server/anomalyStore";

export const dynamic = "force-dynamic";

export function GET() {
  ensureAnomalySimulation();
  const encoder = new TextEncoder();
  const emitter = getAnomalyEmitter();

  let heartbeat: NodeJS.Timeout | null = null;
  let threatenListener: ((payload: unknown) => void) | null = null;
  let statusListener: ((payload: unknown) => void) | null = null;

  const stream = new ReadableStream({
    start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(
          encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
        );
      };

      threatenListener = (payload: unknown) =>
        send("threat-level-changed", payload);
      statusListener = (payload: unknown) => send("status-changed", payload);

      emitter.on("threat-level-changed", threatenListener);
      emitter.on("status-changed", statusListener);
      send("connected", {});

      heartbeat = setInterval(() => send("heartbeat", {}), 15000);

      controller.enqueue(encoder.encode(": stream-open\n\n"));
    },
    cancel() {
      if (heartbeat) {
        clearInterval(heartbeat);
        heartbeat = null;
      }
      if (threatenListener) {
        emitter.off("threat-level-changed", threatenListener);
      }
      if (statusListener) {
        emitter.off("status-changed", statusListener);
      }
    },
  });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      Connection: "keep-alive",
      "Cache-Control": "no-cache, no-transform",
    },
  });
}
