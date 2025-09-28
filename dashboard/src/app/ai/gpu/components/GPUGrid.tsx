"use client";
import GPUCard from "./GPUCard";
import { GPU } from "../types";
// import { useState } from "react";
interface GPUGridProps {
  gpus: GPU[];
  onSelect: (g: GPU) => void;
  onRent: (g: GPU) => void;
}

export default function GPUGrid({ gpus, onSelect, onRent }: GPUGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {gpus.map((gpu) => (
        <GPUCard key={gpu.id} gpu={gpu} onSelect={onSelect} onRent={onRent} />
      ))}
    </div>
  );
}
