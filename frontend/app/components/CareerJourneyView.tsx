"use client";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api";

interface Role {
    id: string;
    name: string;
    eligible: boolean;
    readiness: number; // percentage readiness (0–100)
    description?: string;
    missingSkills?: string[];
    recommendations?: string[];
    resources?: { skill: string; url: string }[];
}

export default function CareerJourneyView() {
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);

    // Fetch profile for current role
    const { data: profile, isLoading: loadingProfile } = useQuery({
        queryKey: ["profile"],
        queryFn: () => api.post("/auth/profile").then(res => res.data),
    });

    // Fetch career path with readiness + recommendations + resources
    const { data: careerPath, isLoading: loadingPath } = useQuery({
        queryKey: ["careerPath", profile?.email, profile?.id],
        queryFn: () =>
            api
                .get("/career-path", {
                    params: {
                        email: profile?.email,
                        userId: profile?.id,
                    },
                })
                .then(res => res.data),
        enabled: !!profile, // only run once profile is loaded
    });

    if (loadingProfile || loadingPath) return <p>Loading career journey...</p>;
    if (!profile || !careerPath)
        return <p className="text-red-500">Failed to load data.</p>;

    const currentRoleId = profile.currentRoleId;
    const roles: Role[] = careerPath.roles || [];

    return (
        <div className="flex items-center justify-between w-full mt-6 relative">
            {roles.map((role: Role, index: number) => {
                const isCurrent = role.id === currentRoleId;
                const isEligible = role.eligible;

                return (
                    <div
                        key={role.id}
                        className="flex flex-col items-center flex-1 relative cursor-pointer"
                        onClick={() => setSelectedRole(role)}
                    >
                        {/* Circle with readiness percentage */}
                        <div
                            className={`w-16 h-16 flex items-center justify-center rounded-full border-2 text-sm font-bold
                ${isCurrent ? "bg-blue-600 text-white border-blue-600" :
                                    isEligible ? "bg-green-500 text-white border-green-500" :
                                        "bg-gray-300 text-gray-700 border-gray-400"}
              `}
                        >
                            {role.readiness}%
                        </div>
                        {/* Label */}
                        <p className="mt-2 text-sm font-medium">{role.name}</p>
                        {/* Connector */}
                        {index < roles.length - 1 && (
                            <div className="w-full h-0.5 bg-gray-400 mt-2"></div>
                        )}
                    </div>
                );
            })}

            {/* Modal */}
            {selectedRole && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
                    <div className="bg-white rounded-lg shadow-lg p-6 w-96 relative">
                        <button
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                            onClick={() => setSelectedRole(null)}
                        >
                            ✖
                        </button>
                        <h3 className="text-xl font-bold mb-2">{selectedRole.name}</h3>
                        <p className="text-sm text-gray-600 mb-4">
                            {selectedRole.description || "No description available."}
                        </p>
                        <p className="mb-2">
                            Eligibility:{" "}
                            <span
                                className={
                                    selectedRole.eligible ? "text-green-600" : "text-red-600"
                                }
                            >
                                {selectedRole.eligible ? "Eligible ✅" : "Not Eligible ❌"}
                            </span>
                        </p>
                        <p className="mb-4">Readiness: {selectedRole.readiness}%</p>

                        {/* Missing Skills */}
                        {selectedRole.missingSkills?.length ? (
                            <div className="mb-4">
                                <p className="font-medium">Missing Skills:</p>
                                <ul className="list-disc list-inside text-sm text-gray-700">
                                    {selectedRole.missingSkills.map(skill => (
                                        <li key={skill}>{skill}</li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 mb-4">No missing skills 🎉</p>
                        )}

                        {/* Recommendations */}
                        {selectedRole.recommendations?.length ? (
                            <div className="mb-4">
                                <p className="font-medium">Recommendations:</p>
                                <ul className="list-disc list-inside text-sm text-gray-700">
                                    {selectedRole.recommendations.map(rec => (
                                        <li key={rec}>{rec}</li>
                                    ))}
                                </ul>
                            </div>
                        ) : null}

                        {/* Learning Resources */}
                        {selectedRole.resources?.length ? (
                            <div>
                                <p className="font-medium">Learning Resources:</p>
                                <ul className="list-disc list-inside text-sm text-blue-600">
                                    {selectedRole.resources.map(res => (
                                        <li key={res.skill}>
                                            <a
                                                href={res.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {res.skill} → Learn here
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500">No resources linked yet.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
