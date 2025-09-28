"use client";
import { useState } from "react";
import { BiometricSession } from "../types";
export default function BiometricLogin({ onLogin }: { onLogin: (session: BiometricSession) => void }) {
  const [type, setType] = useState<"fingerprint" | "face" | "voice">("fingerprint");
  function handleLogin() {
    onLogin({
      userId: "user-123",
      biometricType: type,
      sessionId: "session-abc",
      issuedAt: new Date().toISOString(),
      valid: true,
    });
  }
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow mb-4">
      <div className="font-bold mb-2">Biometric Login</div>
  <select value={type} onChange={e => setType(e.target.value as "fingerprint" | "face" | "voice")} className="rounded border p-2 mb-2">
        <option value="fingerprint">Fingerprint</option>
        <option value="face">Face</option>
        <option value="voice">Voice</option>
      </select>
      <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded" onClick={handleLogin}>Login with {type}</button>
    </div>
  );
}
