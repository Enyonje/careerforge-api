"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../lib/api";

export default function AdminEmployerManagement() {
    const queryClient = useQueryClient();

    const { data, isLoading, error } = useQuery({
        queryKey: ["employers"],
        queryFn: () => api.get("/admin/employers").then(res => res.data),
    });

    const suspendEmployer = useMutation({
        mutationFn: (employerId: string) => api.post(`/v1/admin/employers/${employerId}/suspend`),
        onSuccess: () => queryClient.invalidateQueries(["employers"]),
    });

    if (isLoading) return <p>Loading employers...</p>;
    if (error) return <p className="text-red-500">Failed to load employers.</p>;

    return (
        <div className="p-6 border rounded bg-white shadow-sm">
            <h3 className="text-xl font-bold mb-4">Employer Management</h3>
            <ul className="space-y-4">
                {data.employers.map((employer: any) => (
                    <li key={employer.id} className="p-4 border rounded bg-gray-50 flex justify-between items-center">
                        <div>
                            <p className="font-medium">{employer.name}</p>
                            <p className="text-sm text-gray-600">{employer.email}</p>
                            <p className="text-sm text-gray-500">Status: {employer.status}</p>
                        </div>
                        <button
                            onClick={() => suspendEmployer.mutate(employer.id)}
                            className="px-4 py-2 bg-red-600 text-white rounded"
                        >
                            🚫 Suspend
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
