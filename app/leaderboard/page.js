"use client";

import { useEffect, useState } from "react";
import { getUserData } from "../../lib/storage";

export default function LeaderboardPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = getUserData();
    setUser(data);
  }, []);

  if (!user) return <p className="text-center mt-10">Loading leaderboard...</p>;

  const leaderboard = [
    { name: "Aarav", points: 220 },
    { name: "Diya", points: 190 },
    { name: "Rahul", points: 175 },
    { name: "You", points: user.points },
    { name: "Sneha", points: 140 },
    { name: "Kiran", points: 120 },
  ].sort((a, b) => b.points - a.points);

  const userRank = leaderboard.findIndex((person) => person.name === "You") + 1;

  return (
    <main className="min-h-screen bg-green-50 p-8">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
        🏆 EcoRally Leaderboard
      </h1>

      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <div className="space-y-4">
          {leaderboard.map((person, index) => (
            <div
              key={index}
              className={`flex justify-between items-center p-4 rounded-lg ${
                person.name === "You"
                  ? "bg-green-200 border-2 border-green-600"
                  : "bg-gray-100"
              }`}
            >
              <p className="font-semibold text-lg">
                #{index + 1} {person.name}
              </p>
              <p className="font-bold text-green-700">{person.points} pts</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center bg-yellow-100 p-4 rounded-xl">
          <h2 className="text-2xl font-bold text-yellow-700">
            Your Rank: #{userRank}
          </h2>
          <p className="text-lg mt-2">Keep recycling to climb higher 🚀</p>
        </div>
      </div>
    </main>
  );
}
