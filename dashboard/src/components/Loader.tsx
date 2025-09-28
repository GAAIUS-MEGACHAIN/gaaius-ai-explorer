import React from 'react';

export function Loader() {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="animate-pulse space-y-2 w-full max-w-3xl">
        <div className="h-6 rounded bg-[#0f1720]" />
        <div className="h-40 rounded bg-[#0b0f14]" />
        <div className="h-6 rounded bg-[#0f1720]" />
      </div>
    </div>
  );
}
