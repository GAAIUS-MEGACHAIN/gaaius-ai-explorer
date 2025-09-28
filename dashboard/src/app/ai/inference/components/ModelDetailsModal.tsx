"use client";
import { useState } from "react";
import { Model, Review } from "../types";
export default function ModelDetailsModal({ model, onClose, onReview }: { model: Model, onClose: () => void, onReview: (r: Review) => void }) {
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-2xl">×</button>
        <h2 className="text-2xl font-bold mb-2">{model.name}</h2>
        <div className="mb-2">Description: {model.description}</div>
        <div className="mb-2">Owner: {model.owner}</div>
        <div className="mb-2">Endpoint: <span className="font-mono">{model.endpoint}</span></div>
        <div className="mb-2">Price: {model.price}</div>
        <div className="mb-2">Tags: {model.tags.join(", ")}</div>
        <div className="mb-2">Rating: {model.rating} / 5</div>
        <div className="mb-2">Usage: {model.usage}</div>
        <div className="mb-2">Status: {model.status}</div>
        <div className="mb-2">Reviews:</div>
        <ul className="list-disc ml-6 max-h-32 overflow-y-auto">
          {model.reviews.map((r, i) => <li key={i}><b>{r.user}</b> ({r.rating}/5): {r.comment} <span className="text-xs text-neutral-500">{r.date}</span></li>)}
        </ul>
        <div className="mt-4">
          <h4 className="font-semibold">Leave a Review</h4>
          <input type="number" min={1} max={5} value={rating} onChange={e => setRating(Number(e.target.value))} className="rounded border p-2 w-16 mr-2" />
          <input type="text" placeholder="Your review" value={review} onChange={e => setReview(e.target.value)} className="rounded border p-2 w-64 mr-2" />
          <button onClick={() => { onReview({ user: "alice@aisev.com", rating, comment: review, date: new Date().toISOString() }); setReview(""); setRating(5); }} className="bg-blue-600 text-white px-2 py-1 rounded">Submit</button>
        </div>
      </div>
    </div>
  );
}
