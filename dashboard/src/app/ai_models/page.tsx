// AI Model Registry Page
// Robust, production-grade UI for browsing, downloading, and using real AI models
'use client';
import React, { useEffect, useState } from 'react';
import { fetchModels, downloadModel, inferModel, AIModel, InferenceResult } from './api';
import { Loader2, Download, CheckCircle, PlayCircle } from 'lucide-react';

export default function AIModelRegistryPage() {
  const [models, setModels] = useState<AIModel[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [inferring, setInferring] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [inferenceResult, setInferenceResult] = useState<{ id: string; result: InferenceResult } | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchModels()
      .then(setModels)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDownload = async (id: string) => {
    setDownloading(id);
    setError(null);
    try {
      await downloadModel(id);
      const updated = await fetchModels();
      setModels(updated);
    } catch (e) {
      if (e instanceof Error) setError(e.message);
      else setError('Unknown error');
    } finally {
      setDownloading(null);
    }
  };

  const handleInfer = async (id: string) => {
    setInferring(id);
    setError(null);
    setInferenceResult(null);
    try {
      // For demo, send a generic input; in production, use a real input form per model type
      const result = await inferModel(id, { text: 'GAAIUS MEGACHAIN test input' });
      setInferenceResult({ id, result });
    } catch (e) {
      if (e instanceof Error) setError(e.message);
      else setError('Unknown error');
    } finally {
      setInferring(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">AI Model Registry</h1>
      {loading && <div className="flex items-center gap-2"><Loader2 className="animate-spin" /> Loading models...</div>}
      {error && <div className="text-red-500 mb-4">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map(model => (
          <div key={model.id} className="border rounded-lg p-6 shadow bg-white dark:bg-zinc-900 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-lg">{model.name}</span>
              <span className="text-xs bg-zinc-200 dark:bg-zinc-700 rounded px-2 py-0.5 ml-2">{model.type.toUpperCase()}</span>
            </div>
            <div className="text-sm text-zinc-600 dark:text-zinc-300">{model.description}</div>
            <div className="flex flex-wrap gap-2 mt-2">
              {model.tags.map(tag => (
                <span key={tag} className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded px-2 py-0.5">{tag}</span>
              ))}
            </div>
            <div className="flex items-center gap-3 mt-4">
              {model.downloaded ? (
                <span className="flex items-center gap-1 text-green-600"><CheckCircle size={18} /> Downloaded</span>
              ) : (
                <button
                  className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                  onClick={() => handleDownload(model.id)}
                  disabled={!!downloading}
                >
                  {downloading === model.id ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
                  Download
                </button>
              )}
              <button
                className="flex items-center gap-1 px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
                onClick={() => handleInfer(model.id)}
                disabled={!model.downloaded || !!inferring}
              >
                {inferring === model.id ? <Loader2 className="animate-spin" size={18} /> : <PlayCircle size={18} />}
                Inference
              </button>
            </div>
            {inferenceResult && inferenceResult.id === model.id && (
              <div className="mt-2 text-xs bg-zinc-100 dark:bg-zinc-800 rounded p-2">
                <div className="font-semibold mb-1">Inference Result:</div>
                <pre className="whitespace-pre-wrap break-all">{JSON.stringify(inferenceResult.result, null, 2)}</pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
