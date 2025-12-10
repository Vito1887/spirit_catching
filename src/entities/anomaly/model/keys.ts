export const anomalyKeys = {
  all: () => ["anomalies"] as const,
  list: () => [...anomalyKeys.all(), "list"] as const,
};
