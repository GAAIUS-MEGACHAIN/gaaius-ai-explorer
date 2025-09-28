import { create } from "zustand";

export interface AIJob {
  id: number;
  name: string;
  gpu: string;
  status: "pending" | "running" | "completed";
  started: string;
  completed?: string;
}

export interface GPU {
  id: number;
  name: string;
  available: boolean;
  price: number;
}

interface AIServiceState {
  jobs: AIJob[];
  gpus: GPU[];
  addJob: (job: Omit<AIJob, "id" | "status" | "started">) => void;
  completeJob: (id: number) => void;
  addGPU: (gpu: Omit<GPU, "id">) => void;
}

export const useAIServiceStore = create<AIServiceState>((set, get) => ({
  jobs: [],
  gpus: [
    { id: 1, name: "NVIDIA A100", available: true, price: 10 },
    { id: 2, name: "RTX 4090", available: true, price: 7 },
    { id: 3, name: "Tesla V100", available: false, price: 5 },
  ],
  addJob: (job) => {
    const id = get().jobs.length + 1;
    const started = new Date().toISOString();
    set((state) => ({
      jobs: [
        ...state.jobs,
        { id, ...job, status: "pending", started },
      ],
    }));
  },
  completeJob: (id) => {
    set((state) => ({
      jobs: state.jobs.map((j) =>
        j.id === id && j.status !== "completed"
          ? { ...j, status: "completed", completed: new Date().toISOString() }
          : j
      ),
    }));
  },
  addGPU: (gpu) => {
    const id = get().gpus.length + 1;
    set((state) => ({ gpus: [...state.gpus, { id, ...gpu }] }));
  },
}));
