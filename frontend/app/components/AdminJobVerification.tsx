"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../lib/api";

export default function AdminJobVerification() {
    const queryClient = useQueryClient();

    const { data, isLoading, error } = useQuery({
        queryKey: ["pendingJobs"],
        queryFn: () => api.get("/admin/jobs/pending").then(res => res.data),
    });

    const verifyJob = useMutation({
        mutationFn: (jobId: string) => api.post(`/v1/admin/jobs/${jobId}/verify`),
        onSuccess: () => queryClient.invalidateQueries(["pendingJobs"]),
    });

    if (isLoading) return <p>Loading pending jobs...</p>;
    if (error) return <p className="text-red-500">Failed to load jobs.</p>;

    return (
        <div className="p-6 border rounded bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-4">Job Verification</h3>
            <ul className="space-y-4">
                {data.jobs.map((job: any) => (
                    <li key={job.id} className="p-4 border rounded bg-gray-50 flex justify-between items-center">
                        <div>
                            <p className="font-medium">{job.title}</p>
                            <p className="text-sm text-gray-600">{job.company}</p>
                            <p className="text-sm text-gray-500">Location: {job.location}</p>
                        </div>
                        <button
                            onClick={() => verifyJob.mutate(job.id)}
                            className="px-4 py-2 bg-green-600 text-white rounded"
                        >
                            ✅ Verify
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
