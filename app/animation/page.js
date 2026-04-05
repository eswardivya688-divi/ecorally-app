"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AnimationPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/rewards");
    }, 4000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-green-50">

      <div className="text-6xl mb-6 animate-bounce">🧍‍♂️</div>

      <div className="text-5xl flex gap-6 mb-6">
        <span className="animate-pulse">🧴</span>
        <span>➡️</span>
        <span className="animate-bounce">🗑️</span>
      </div>

      <h1 className="text-3xl font-bold text-green-700">
        Processing Eco Action...
      </h1>

      <p className="text-gray-700 mt-2">
        Verifying responsible disposal
      </p>

    </main>
  );
}