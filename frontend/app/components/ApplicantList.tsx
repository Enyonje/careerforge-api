// components/ApplicantList.tsx
"use client";
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api";

interface Applicant {
    id: string;
    name: string;
    readiness: number;
    eligible: boolean;
    missingSkills: string[];
    badges: string[];
}

export default function ApplicantList({ jobId }: { jobId: string }) {
    const { data, isLoading, error } = useQuery({
        queryKey: ["applicants", jobId],
        queryFn: () => api.get(`/employer/jobs/${jobId}/applicants`).then(res => res.data),
    });

    if (isLoading) return <p>Loading applicants...</p>;
    if (error) return <p className="text-red-500">Failed to load applicants.</p>;

    return (
        <div className="p-6 border rounded bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-4">Applicants</h3>
            <ul className="space-y-4">
                {data.applicants.map((applicant: Applicant) => (
                    <li key={applicant.id} className="p-4 border rounded bg-gray-50">
                        <p className="font-medium">{applicant.name}</p>
                        <p className="text-sm text-gray-600">
                            Readiness: {applicant.readiness}% {applicant.eligible ? "✅ Eligible" : "❌ Not Eligible"}
                        </p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div
                                className={`h-2 rounded-full ${applicant.readiness >= 70 ? "bg-green-500" : "bg-blue-500"
                                    }`}
                                style={{ width: `${applicant.readiness}%` }}
                            ></div>
                        </div>

                        {/* Missing Skills */}
                        {applicant.missingSkills.length ? (
                            <div className="mt-2">
                                <p className="text-sm font-medium">Missing Skills:</p>
                                <ul className="list-disc list-inside text-sm text-gray-700">
                                    {applicant.missingSkills.map(skill => (
                                        <li key={skill}>{skill}</li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 mt-2">No missing skills 🎉</p>
                        )}

                        {/* Badges */}
                        {applicant.badges.length ? (
                            <div className="mt-2">
                                <p className="text-sm font-medium">Badges:</p>
                                <ul className="flex gap-2 text-sm">
                                    {applicant.badges.map(badge => (
                                        <li key={badge} className="px-2 py-1 bg-yellow-100 rounded">{badge}</li>
                                    ))}
                                </ul>
                            </div>
                        ) : null}

                        {/* Shortlist Button */}
                        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
                            Shortlist
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
