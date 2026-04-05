"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VideoProofPage() {
  const [videoUploaded, setVideoUploaded] = useState(false);
  const [videoName, setVideoName] = useState("");
  const router = useRouter();

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoUploaded(true);
      setVideoName(file.name);
    }
  };

  const handleContinue = () => {
    if (!videoUploaded) {
      alert("Please upload a short disposal video first.");
      return;
    }

    localStorage.setItem("videoProofUploaded", "true");
    router.push("/animation");
  };

  return (
    <main className="min-h-screen bg-green-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-10 text-center border border-green-200">
        <h1 className="text-4xl font-bold text-green-700 mb-4">
          🎥 Upload Disposal Video
        </h1>

        <p className="text-lg text-gray-700 mb-6">
          Upload a short video showing that the waste was dropped into the smart dustbin.
        </p>

        <div className="bg-gray-100 p-6 rounded-xl mb-6">
          <input
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
            className="w-full"
          />
        </div>

        {videoUploaded && (
          <p className="text-green-700 font-semibold mb-4">
            ✅ Uploaded: {videoName}
          </p>
        )}

        <button
          onClick={handleContinue}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-semibold"
        >
          Continue to Verification Story →
        </button>
      </div>
    </main>
  );
}
