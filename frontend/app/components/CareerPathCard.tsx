// components/CareerPathCard.tsx
import React from "react";

interface CareerPathCardProps {
    role: { id: string; name: string; eligible: boolean; description?: string };
}

export default function CareerPathCard({ role }: CareerPathCardProps) {
    return (
        <div className="border rounded-lg p-4 shadow-sm bg-white">
            <h3 className="text-lg font-semibold">{role.name}</h3>
            <p className="text-sm text-gray-600">{role.description || "No description available."}</p>
            <p className="mt-2">
                Eligibility:{" "}
                <span className={role.eligible ? "text-green-600" : "text-red-600"}>
                    {role.eligible ? "Eligible ✅" : "Not Eligible ❌"}
                </span>
            </p>
        </div>
    );
}
