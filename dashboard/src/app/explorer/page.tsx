"use client";
import TransactionFeed from "./components/TransactionFeed";
import BlockFeed from "./components/BlockFeed";
import JobFeed from "./components/JobFeed";

export default function ExplorerPage() {
  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Advanced Explorer</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TransactionFeed />
        <BlockFeed />
        <JobFeed />
      </div>
    </div>
  );
}
