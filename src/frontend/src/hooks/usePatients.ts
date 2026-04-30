import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { PatientRecord } from "../types/patient";

export function useGetAllPatients() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PatientRecord[]>({
    queryKey: ["patients"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPatients();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPatient(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PatientRecord | null>({
    queryKey: ["patient", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getPatient(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useSearchPatients(searchTerm: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PatientRecord[]>({
    queryKey: ["patients", "search", searchTerm],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchPatients(searchTerm);
    },
    enabled: !!actor && !isFetching && searchTerm.trim().length > 0,
  });
}

export function useAddPatient() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      age: bigint;
      glucose: number;
      bloodPressure: bigint;
      bmi: number;
      cholesterol: number;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addPatient(
        data.name,
        data.age,
        data.glucose,
        data.bloodPressure,
        data.bmi,
        data.cholesterol,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
}

export function useDeletePatient() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deletePatient(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
}
