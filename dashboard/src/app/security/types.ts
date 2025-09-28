export interface QuantumSafeSignature {
  publicKey: string;
  signature: string;
  algorithm: string;
  timestamp: string;
}

export interface BiometricSession {
  userId: string;
  biometricType: "fingerprint" | "face" | "voice";
  sessionId: string;
  issuedAt: string;
  valid: boolean;
}

export interface AuditTrail {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  details: string;
}

export interface EnterpriseFeature {
  id: string;
  type: "subnet" | "identity" | "billing" | "compliance";
  enabled: boolean;
  config: Record<string, unknown>;
}
