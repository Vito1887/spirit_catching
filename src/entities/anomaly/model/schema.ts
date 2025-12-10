import { z } from "zod";

export const ThreatLevelSchema = z.enum([
  "Low",
  "Elevated",
  "High",
  "Critical",
]);

export const AnomalyStatusSchema = z.enum(["Active", "Captured"]);

export const AnomalySchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  location: z.string(),
  threatLevel: ThreatLevelSchema,
  status: AnomalyStatusSchema,
});

export const AnomalyListResponseSchema = z.object({
  items: z.array(AnomalySchema),
});

export const CaptureResponseSchema = z.object({
  item: AnomalySchema,
  message: z.string(),
});

export const ApiErrorSchema = z.object({
  message: z.string(),
});

export const ThreatLevelEventSchema = z.object({
  id: z.string(),
  threatLevel: ThreatLevelSchema,
});

export const StatusEventSchema = z.object({
  id: z.string(),
  status: AnomalyStatusSchema,
});
