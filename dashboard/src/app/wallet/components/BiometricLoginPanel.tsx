import React from 'react';

interface BiometricLoginPanelProps {
  onLogin: (success: boolean) => void;
}

const BiometricLoginPanel: React.FC<BiometricLoginPanelProps> = ({ onLogin }) => {
  const [status, setStatus] = React.useState('');

  async function handleBiometric() {
    setStatus('Authenticating...');
    try {
      // Dynamically import to avoid SSR issues
      const { biometricLogin } = await import('../quantumSafeWallet');
      const ok = await biometricLogin();
      setStatus(ok ? 'Authenticated!' : 'Failed');
      onLogin(ok);
    } catch (e) {
      setStatus('Error: ' + ((e as { message?: string }).message || e?.toString?.() || 'Unknown error'));
      onLogin(false);
    }
  }

  return (
    <div className="p-4 border rounded-lg bg-gray-50">
      <h3 className="font-bold mb-2">Biometric Login</h3>
      <button onClick={handleBiometric} className="btn btn-primary">Authenticate</button>
      {status && <div className="mt-2 text-xs text-gray-600">{status}</div>}
    </div>
  );
};

export default BiometricLoginPanel;
