import { useMutation } from "@tanstack/react-query";
import { queryClient } from "~/lib/query-client";
import { CAR_API } from "./car.api";
import { CAR_KEYS } from "./car.keys";

export const useCreateCarMutation = () =>
  useMutation({
    mutationFn: (data: FormData) => CAR_API.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CAR_KEYS.list });
    },
  });

export const useUpdateCarMutation = () =>
  useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: FormData }) =>
      CAR_API.update(id, payload),
    // Detail keys sit under the list key, so this refreshes both
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CAR_KEYS.list });
    },
  });

export const useActivateCarMutation = () => {
  return useMutation({
    mutationFn: (id: string) => CAR_API.activate(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: CAR_KEYS.detail(id) });
    },
  });
};

export const useDisableCarMutation = () => {
  return useMutation({
    mutationFn: (id: string) => CAR_API.disable(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: CAR_KEYS.detail(id) });
    },
  });
};

export const useDeleteCarMutation = () => {
  return useMutation({
    mutationFn: (id: string) => CAR_API.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CAR_KEYS.list });
    },
  });
};
