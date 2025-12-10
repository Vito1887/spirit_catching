import { z } from "zod";
import {
  AnomalyListResponseSchema,
  AnomalySchema,
  AnomalyStatusSchema,
  CaptureResponseSchema,
  StatusEventSchema,
  ThreatLevelEventSchema,
  ThreatLevelSchema,
} from "./schema";

export type ThreatLevel = z.infer<typeof ThreatLevelSchema>;
export type AnomalyStatus = z.infer<typeof AnomalyStatusSchema>;
export type Anomaly = z.infer<typeof AnomalySchema>;
export type AnomalyListResponse = z.infer<typeof AnomalyListResponseSchema>;
export type CaptureResponse = z.infer<typeof CaptureResponseSchema>;
export type ThreatLevelEvent = z.infer<typeof ThreatLevelEventSchema>;
export type StatusEvent = z.infer<typeof StatusEventSchema>;
