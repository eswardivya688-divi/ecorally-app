"use client";

import { useState, useEffect } from "react";
import { getUserData, saveUserData } from "../../lib/storage";

export default function RewardsPage() {
  const [user, setUser] = useState(null);
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    const data = getUserData();
    setUser(data);
  }, []);

  const handleClaim = () => {
    if (!user || claimed) return;

    const updatedUser = {
      ...user,
      points: user.points + 10,
    };

    saveUserData(updatedUser);
    setUser(updatedUser);
    setClaimed(true);
  };

  if (!user) return <p className="p-6">Loading...</p>;

  return (
    <main className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-6 text-center">
      
      <h1 className="text-4xl font-bold text-green-700 mb-4">
        🎉 Reward Unlocked!
      </h1>

      <p className="text-xl text-gray-700 mb-6">
        You earned <span className="font-bold text-green-800">+10 EcoPoints</span> 🌱
      </p>

      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <p className="text-lg mb-2">🏆 Total Points: {user.points}</p>
        <p className="text-lg mb-4">🔥 Keep recycling to earn more rewards!</p>

        <button
          onClick={handleClaim}
          className={`px-6 py-3 rounded-lg font-semibold ${
            claimed
              ? "bg-gray-400 text-white"
              : "bg-green-600 text-white hover:bg-green-700"
          }`}
        >
          {claimed ? "Reward Claimed ✅" : "Claim Reward"}
        </button>

        {claimed && (
          <div className="mt-6">
            <a
              href="/redeem"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg inline-block"
            >
              Go to Redeem Page 🎁
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
