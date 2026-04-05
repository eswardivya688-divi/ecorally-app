"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StoryPage() {
  const [step, setStep] = useState(0);
  const router = useRouter();

  const scenes = [
    {
      emoji: "🚶‍♂️🥤",
      title: "After Class...",
      text: "A student walks with a plastic bottle after class.",
      bg: "bg-blue-100",
    },
    {
      emoji: "🤔🛣️",
      title: "Bad Choice?",
      text: "He thinks of throwing it on the road.",
      bg: "bg-red-100",
    },
    {
      emoji: "🗑️✨",
      title: "Smart Dustbin Found!",
      text: "Suddenly, he notices the EcoRally smart dustbin nearby.",
      bg: "bg-yellow-100",
    },
    {
      emoji: "♻️🌍",
      title: "Right Action!",
      text: "He throws it properly and protects the environment.",
      bg: "bg-green-100",
    },
  ];

  const nextStep = () => {
    if (step < scenes.length - 1) {
      setStep(step + 1);
    } else {
      router.push("/proof");
    }
  };

  return (
    <main className={`min-h-screen flex items-center justify-center p-6 transition-all duration-500 ${scenes[step].bg}`}>
      <div className="bg-white shadow-2xl rounded-3xl p-8 max-w-md w-full text-center animate-pulse">
        
        <div className="text-7xl mb-6">{scenes[step].emoji}</div>

        <h1 className="text-3xl font-bold text-green-700 mb-3">
          {scenes[step].title}
        </h1>

        <p className="text-lg text-gray-700 mb-6">
          {scenes[step].text}
        </p>

        <button
          onClick={nextStep}
          className="bg-green-600 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-green-700 transition"
        >
          {step === scenes.length - 1 ? "Continue to Proof →" : "Next Scene →"}
        </button>
      </div>
    </main>
  );
}