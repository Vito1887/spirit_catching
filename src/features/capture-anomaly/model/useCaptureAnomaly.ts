import { useMutation, useQueryClient } from "@tanstack/react-query";
import { captureAnomalyRequest } from "@/entities/anomaly/api";
import { anomalyKeys } from "@/entities/anomaly/model/keys";
import { AnomalyListResponse } from "@/entities/anomaly/model/types";

type MutationContext = {
  previous?: AnomalyListResponse;
};

type UseCaptureAnomalyOptions = {
  onError?: (message: string) => void;
  onSuccess?: (message: string) => void;
};

export const useCaptureAnomaly = (options?: UseCaptureAnomalyOptions) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [...anomalyKeys.list(), "capture"],
    mutationFn: (id: string) => captureAnomalyRequest(id),
    onMutate: async (id): Promise<MutationContext> => {
      await queryClient.cancelQueries({ queryKey: anomalyKeys.list() });
      const previous = queryClient.getQueryData<AnomalyListResponse>(
        anomalyKeys.list()
      );

      if (previous) {
        queryClient.setQueryData<AnomalyListResponse>(anomalyKeys.list(), {
          items: previous.items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status: "Captured",
                }
              : item
          ),
        });
      }

      return { previous };
    },
    onError: (error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(anomalyKeys.list(), context.previous);
      }
      options?.onError?.(error.message);
    },
    onSuccess: (data) => {
      options?.onSuccess?.(data.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: anomalyKeys.list() });
    },
  });
};
