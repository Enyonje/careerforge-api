// components/Leaderboard.tsx
"use client";
import React from "react";

interface LeaderboardEntry {
    name: string;
    readiness: number; // overall readiness %
    streak: number;    // learning streak in days
    badges: number;    // number of badges unlocked
}

interface LeaderboardProps {
    entries: LeaderboardEntry[];
}

export default function Leaderboard({ entries }: LeaderboardProps) {
    // Sort by readiness, then streak
    const sorted = [...entries].sort((a, b) => {
        if (b.readiness !== a.readiness) return b.readiness - a.readiness;
        return b.streak - a.streak;
    });

    return (
        <div className="p-6 border rounded bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-4">Leaderboard 🏆</h3>
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100 text-left">
                        <th className="p-2">Rank</th>
                        <th className="p-2">Name</th>
                        <th className="p-2">Readiness</th>
                        <th className="p-2">Streak</th>
                        <th className="p-2">Badges</th>
                    </tr>
                </thead>
                <tbody>
                    {sorted.map((entry, index) => (
                        <tr key={entry.name} className="border-t">
                            <td className="p-2 font-bold">{index + 1}</td>
                            <td className="p-2">{entry.name}</td>
                            <td className="p-2">{entry.readiness}%</td>
                            <td className="p-2">{entry.streak} 🔥</td>
                            <td className="p-2">{entry.badges} 🎖</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
