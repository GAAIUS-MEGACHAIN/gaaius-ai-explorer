import React from "react";

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Card({ title, children, className = "" }: CardProps) {
  return (
    <div className={`bg-white dark:bg-neutral-900 rounded-2xl shadow-lg border border-neutral-200 dark:border-neutral-800 p-6 ${className}`}>
      {title && <div className="text-lg font-bold mb-2 text-cyan-500">{title}</div>}
      {children}
    </div>
  );
}
