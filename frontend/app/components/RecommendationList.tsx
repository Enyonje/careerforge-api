// components/RecommendationList.tsx
import React from "react";

interface RecommendationListProps {
    recommendations: { id: string; text: string; context?: string }[];
}

export default function RecommendationList({ recommendations }: RecommendationListProps) {
    if (!recommendations.length) return <p>No recommendations available.</p>;

    return (
        <ul className="space-y-3">
            {recommendations.map(rec => (
                <li key={rec.id} className="p-4 border rounded bg-gray-50">
                    <p className="font-medium">{rec.text}</p>
                    {rec.context && <p className="text-sm text-gray-600">{rec.context}</p>}
                </li>
            ))}
        </ul>
    );
}
