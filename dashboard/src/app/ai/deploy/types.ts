export interface Deployment {
  id: string;
  name: string;
  owner: string;
  status: "pending" | "running" | "failed" | "completed";
  created: string;
  updated: string;
  endpoint: string;
  logs: string[];
  resources: DeploymentResource[];
}

export interface DeploymentResource {
  type: string;
  name: string;
  usage: string;
}

// --- Added for modular AI/ML deployment dashboard ---
export interface DeployModelFormProps {
  onDeploy: (form: DeployModelFormState) => void;
}

export interface DeployModelFormState {
  modelName: string;
  version: string;
  description: string;
  framework: string;
  entrypoint: string;
  resources: {
    cpu: number;
    memory: number;
    gpu: number;
  };
  storage: number;
  env: { key: string; value: string }[];
  files: File[];
  tags: string[];
  compliance: string[];
}

export interface DeploymentStatusProps {
  status: string;
  logs?: string;
  onViewLogs: () => void;
}

export interface ModelRegistryTableProps {
  models: Array<{
    id: string;
    name: string;
    version: string;
    framework: string;
    status: string;
  }>;
  onSelect: (model: {
    id: string;
    name: string;
    version: string;
    framework: string;
    status: string;
  }) => void;
}

export interface ModelDeploymentDetailsModalProps {
  model: {
    id: string;
    name: string;
    version: string;
    framework: string;
    status: string;
    description?: string;
    endpoint?: string;
    logs?: string[];
  };
  onClose: () => void;
}
