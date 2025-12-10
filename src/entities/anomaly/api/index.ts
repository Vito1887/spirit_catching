import { fetchJson } from "@/shared/api/http";
import {
  AnomalyListResponseSchema,
  CaptureResponseSchema,
} from "../model/schema";

export const getAnomalies = () =>
  fetchJson({
    input: "/api/anomalies",
    schema: AnomalyListResponseSchema,
  });

export const captureAnomalyRequest = (id: string) =>
  fetchJson({
    input: `/api/anomalies/${id}/capture`,
    init: {
      method: "POST",
    },
    schema: CaptureResponseSchema,
  });
