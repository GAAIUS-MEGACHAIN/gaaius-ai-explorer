
"use client";
import { useState } from "react";
import TokenWizardForm from "./components/TokenWizardForm";
import TokenDeploymentStatus from "./components/TokenDeploymentStatus";
import TokenWizardAIHelper from "./components/TokenWizardAIHelper";
import TokenContractManager from "./components/TokenContractManager";
import TokenAutoListing from "./components/TokenAutoListing";
import { TokenWizardForm as TokenWizardFormType, TokenDeployment } from "./types";

export default function TokenPage() {
  const [deployment, setDeployment] = useState<TokenDeployment | null>(null);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function handleFormSubmit(form: TokenWizardFormType) {
    setStatus("Deploying token...");
    try {
      const res = await fetch("/token/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setDeployment({ ...data, id: data.address });
        setStatus("Token deployed successfully!");
      } else {
        setStatus("Deployment failed: " + (data.error || "Unknown error"));
      }
    } catch (e) {
      let msg = "";
      if (typeof e === "object" && e && "message" in e) {
        msg = (e as { message: string }).message;
      } else {
        msg = String(e);
      }
      setStatus("Error: " + msg);
    }
  }

  async function handleAISuggest(prompt: string) {
    setStatus("AI is generating tokenomics...");
    try {
      const res = await fetch("/token/api/ai-tokenomics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (res.ok) {
        setAiSuggestion(data.suggestion);
        setStatus(null);
      } else {
        setStatus("AI error: " + (data.error || "Unknown error"));
      }
    } catch (e) {
      let msg = "";
      if (typeof e === "object" && e && "message" in e) {
        msg = (e as { message: string }).message;
      } else {
        msg = String(e);
      }
      setStatus("AI error: " + msg);
    }
  }

  function handleContractAction(action: string) {
    // TODO: Integrate with contract management backend
    setStatus(`Action '${action}' sent to contract (simulate)`);
  }

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Token Creation & Management</h1>
      <div className="max-w-2xl w-full">
        <TokenWizardAIHelper onSuggest={handleAISuggest} />
        {aiSuggestion && (
          <div className="mb-4 p-3 bg-purple-50 dark:bg-purple-900 rounded text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-700">
            <b>AI Suggestion:</b> {aiSuggestion}
          </div>
        )}
        <TokenWizardForm onSubmit={handleFormSubmit} />
        {status && <div className="mt-4 text-blue-600 dark:text-blue-300 font-semibold">{status}</div>}
        {deployment && <TokenDeploymentStatus deployment={deployment} />}
        {deployment && <TokenContractManager deployment={deployment} onAction={handleContractAction} />}
        {deployment && <TokenAutoListing address={deployment.address} symbol={deployment.id} />}
      </div>
    </div>
  );
}
