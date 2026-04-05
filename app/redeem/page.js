"use client";

import { useEffect, useState } from "react";
import { getUserData, saveUserData } from "../../lib/storage";

export default function RedeemPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = getUserData();
    setUser(data);
  }, []);

  const handleRedeem = (pointsRequired, rewardTitle) => {
    if (!user) return;

    if (user.points >= pointsRequired) {
      const updatedUser = {
        ...user,
        points: user.points - pointsRequired,
      };

      saveUserData(updatedUser);
      setUser(updatedUser);

      alert(`✅ ${rewardTitle} redeemed successfully!`);
    } else {
      alert("❌ Not enough EcoPoints!");
    }
  };

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  const rewards = [
    { title: "🎓 Fresher Event Coupon", points: 50 },
    { title: "☕ Free Cafeteria Drink", points: 40 },
    { title: "💻 Hackathon Snack Pass", points: 60 },
    { title: "🎫 Campus Event Entry", points: 70 },
    { title: "📚 Library Bonus Pass", points: 80 },
  ];

  return (
    <main className="min-h-screen bg-green-50 p-8">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
        🎁 Redeem Your EcoPoints
      </h1>

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <p className="text-center text-xl mb-6 font-semibold">
          Your Points: <span className="text-green-700">{user.points}</span>
        </p>

        <div className="grid gap-4">
          {rewards.map((reward, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-100 p-4 rounded-xl"
            >
              <div>
                <h2 className="text-lg font-semibold">{reward.title}</h2>
                <p className="text-gray-600">{reward.points} points required</p>
              </div>

              <button
                onClick={() => handleRedeem(reward.points, reward.title)}
                className={`px-5 py-2 rounded-lg font-semibold ${
                  user.points >= reward.points
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-gray-400 text-white"
                }`}
              >
                Redeem
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}