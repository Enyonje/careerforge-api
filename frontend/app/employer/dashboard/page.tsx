// app/employer/dashboard/page.tsx
"use client";
import { useQuery } from "@tanstack/react-query";
import api from "../../lib/api";

export default function EmployerDashboard() {
    const { data: jobs, isLoading } = useQuery({
        queryKey: ["employerJobs"],
        queryFn: () => api.get("/employer/jobs").then(res => res.data),
    });

    if (isLoading) return <p>Loading employer dashboard...</p>;

    return (
        <div className="p-6 space-y-8">
            <h2 className="text-2xl font-bold">Employer Dashboard</h2>

            {/* Job Listings */}
            <section>
                <h3 className="text-xl font-semibold mb-4">Your Verified Jobs</h3>
                <ul className="space-y-4">
                    {jobs.map((job: any) => (
                        <li key={job.id} className="p-4 border rounded bg-gray-50">
                            <p className="font-medium">{job.title}</p>
                            <p className="text-sm text-gray-600">{job.location}</p>
                            <p className="text-sm text-gray-500">Applicants: {job.applicantCount}</p>
                            <a
                                href={`/employer/jobs/${job.id}`}
                                className="text-blue-600 hover:underline text-sm"
                            >
                                View Applicants
                            </a>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Post New Job */}
            <section>
                <h3 className="text-xl font-semibold mb-4">Post a New Job</h3>
                <button className="px-4 py-2 bg-blue-600 text-white rounded">
                    + Create Job
                </button>
            </section>
        </div>
    );
}
