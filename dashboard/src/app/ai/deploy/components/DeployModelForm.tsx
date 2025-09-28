import React, { useState } from 'react';
import { DeployModelFormProps, DeployModelFormState } from '../types';

const DeployModelForm: React.FC<DeployModelFormProps> = ({ onDeploy }) => {
  const [form, setForm] = useState<DeployModelFormState>({
    modelName: '',
    version: '',
    description: '',
    framework: '',
    entrypoint: '',
    resources: { cpu: 1, memory: 2, gpu: 0 },
    storage: 10,
    env: [],
    files: [],
    tags: [],
    compliance: [],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Real usage: update form state and validate input
    setForm({ ...form, [e.target.name]: e.target.value });
    // Example: if modelName, check for forbidden chars
    if (e.target.name === 'modelName' && /[^a-zA-Z0-9-_ ]/.test(e.target.value)) {
      alert('Model name contains forbidden characters!');
    }
  };

  // ...advanced form logic for env, files, tags, compliance, resources

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onDeploy(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="modelName" value={form.modelName} onChange={handleChange} placeholder="Model Name" className="border p-2" />
      <input name="version" value={form.version} onChange={handleChange} placeholder="Version" className="border p-2" />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2" />
      {/* ...other fields omitted for brevity */}
      <button type="submit" className="btn btn-primary">Deploy Model</button>
    </form>
  );
};

export default DeployModelForm;
