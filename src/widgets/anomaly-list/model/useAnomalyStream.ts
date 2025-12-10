import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { anomalyKeys } from "@/entities/anomaly/model/keys";
import {
  StatusEventSchema,
  ThreatLevelEventSchema,
} from "@/entities/anomaly/model/schema";
import { AnomalyListResponse } from "@/entities/anomaly/model/types";

type StreamState = "connecting" | "open" | "closed";

export const useAnomalyStream = () => {
  const queryClient = useQueryClient();
  const [state, setState] = useState<StreamState>("connecting");

  useEffect(() => {
    const source = new EventSource("/api/anomalies/stream");

    source.onopen = () => setState("open");
    source.onerror = () => setState("closed");

    const updateThreat = (event: MessageEvent) => {
      const parsed = ThreatLevelEventSchema.safeParse(JSON.parse(event.data));
      if (!parsed.success) return;

      queryClient.setQueryData<AnomalyListResponse>(
        anomalyKeys.list(),
        (current) =>
          current
            ? {
                items: current.items.map((item) =>
                  item.id === parsed.data.id
                    ? { ...item, threatLevel: parsed.data.threatLevel }
                    : item
                ),
              }
            : current
      );
    };

    const updateStatus = (event: MessageEvent) => {
      const parsed = StatusEventSchema.safeParse(JSON.parse(event.data));
      if (!parsed.success) return;

      queryClient.setQueryData<AnomalyListResponse>(
        anomalyKeys.list(),
        (current) =>
          current
            ? {
                items: current.items.map((item) =>
                  item.id === parsed.data.id
                    ? { ...item, status: parsed.data.status }
                    : item
                ),
              }
            : current
      );
    };

    source.addEventListener("threat-level-changed", updateThreat);
    source.addEventListener("status-changed", updateStatus);

    return () => {
      source.removeEventListener("threat-level-changed", updateThreat);
      source.removeEventListener("status-changed", updateStatus);
      source.close();
    };
  }, [queryClient]);

  return state;
};
