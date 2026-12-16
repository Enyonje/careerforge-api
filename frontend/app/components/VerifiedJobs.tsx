// components/VerifiedJobs.tsx
"use client";
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api";

export default function VerifiedJobs() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["verifiedJobs"],
        queryFn: () => api.get("/jobs/verified").then(res => res.data),
    });

    if (isLoading) return <p>Loading jobs...</p>;
    if (error) return <p className="text-red-500">Failed to load jobs.</p>;

    const jobs = data?.jobs ?? []; // safely handle undefined

    return (
        <div className="p-6 border rounded bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-4">Verified Jobs</h3>
            {jobs.length > 0 ? (
                <ul className="space-y-4">
                    {jobs.map((job: any) => (
                        <li key={job.id} className="p-4 border rounded bg-gray-50">
                            <p className="font-medium">{job.title}</p>
                            <p className="text-sm text-gray-600">{job.company}</p>
                            <p className="text-sm text-gray-500">Location: {job.location}</p>
                            <p className="text-sm text-gray-500">Match: {job.matchScore}%</p>
                            <a
                                href={job.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline text-sm"
                            >
                                Apply Now
                            </a>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-500">No verified jobs found.</p>
            )}
        </div>
    );
}
