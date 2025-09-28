// AI Model Registry API client for frontend
// Robust, production-grade logic for interacting with backend AI model registry endpoints
import axios from 'axios';

export type ModelType = 'nlp' | 'vision' | 'audio' | 'code';
export interface AIModel {
  id: string;
  name: string;
  type: ModelType;
  description: string;
  source: string;
  downloaded: boolean;
  localPath?: string;
  tags: string[];
}

const API_BASE = '/api/ai';

export async function fetchModels(): Promise<AIModel[]> {
  const res = await axios.get(`${API_BASE}/models`);
  return res.data;
}

export async function downloadModel(id: string): Promise<{ message: string; localPath: string }> {
  const res = await axios.post(`${API_BASE}/models/${id}/download`);
  return res.data;
}

export async function getModelFile(id: string): Promise<Blob> {
  const res = await axios.get(`${API_BASE}/models/${id}/file`, { responseType: 'blob' });
  return res.data;
}

// Define a generic type for inference input/output
export interface InferenceInput {
  [key: string]: string | number | boolean | object | undefined;
}
export interface InferenceResult {
  output: string | number | boolean | object | undefined;
  [key: string]: unknown;
}

export async function inferModel(id: string, input: InferenceInput): Promise<InferenceResult> {
  // For now, returns stub response until backend inference is implemented
  const res = await axios.post<InferenceResult>(`${API_BASE}/models/${id}/infer`, { input });
  return res.data;
}
