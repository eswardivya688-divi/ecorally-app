"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProofPage() {
  const [image, setImage] = useState(null);
  const router = useRouter();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <main className="min-h-screen bg-green-50 flex items-center justify-center p-6">
      <div className="max-w-2xl bg-white rounded-2xl shadow-lg p-8 text-center">
        <h1 className="text-4xl font-bold text-green-700 mb-6">
          📸 Submit Disposal Proof
        </h1>

        <p className="text-lg text-gray-700 mb-6">
          Upload a picture showing that waste was thrown into the dustbin.
        </p>

        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="mb-6"
        />

        {image && (
          <div className="mb-6">
            <img
              src={image}
              alt="Proof"
              className="mx-auto rounded-xl shadow-md max-h-80"
            />
          </div>
        )}

        <button
          onClick={() => router.push("/rewards")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Submit Proof & Continue →
        </button>
      </div>
    </main>
  );
}