// components/JobPostingForm.tsx
"use client";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../lib/api";

export default function JobPostingForm() {
    const queryClient = useQueryClient();
    const [form, setForm] = useState({
        title: "",
        company: "",
        location: "",
        type: "Remote", // Remote, Hybrid, On-site
        description: "",
        salary: "",
        requiredSkills: "",
        readinessThreshold: 70, // default %
    });

    const mutation = useMutation({
        mutationFn: (newJob: any) => api.post("/employer/jobs", newJob),
        onSuccess: () => {
            queryClient.invalidateQueries(["employerJobs"]);
            setForm({
                title: "",
                company: "",
                location: "",
                type: "Remote",
                description: "",
                salary: "",
                requiredSkills: "",
                readinessThreshold: 70,
            });
        },
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutation.mutate({
            ...form,
            requiredSkills: form.requiredSkills.split(",").map(s => s.trim()),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-6 border rounded bg-white shadow-sm">
            <h3 className="text-xl font-bold">Post a Verified Job</h3>

            <input name="title" value={form.title} onChange={handleChange} placeholder="Job Title" className="w-full p-2 border rounded" />
            <input name="company" value={form.company} onChange={handleChange} placeholder="Company Name" className="w-full p-2 border rounded" />
            <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="w-full p-2 border rounded" />

            <select name="type" value={form.type} onChange={handleChange} className="w-full p-2 border rounded">
                <option>Remote</option>
                <option>Hybrid</option>
                <option>On-site</option>
            </select>

            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Job Description" className="w-full p-2 border rounded" />

            <input name="salary" value={form.salary} onChange={handleChange} placeholder="Salary Range" className="w-full p-2 border rounded" />

            <input name="requiredSkills" value={form.requiredSkills} onChange={handleChange} placeholder="Required Skills (comma separated)" className="w-full p-2 border rounded" />

            <label className="block">
                Readiness Threshold (%)
                <input type="number" name="readinessThreshold" value={form.readinessThreshold} onChange={handleChange} className="w-full p-2 border rounded" />
            </label>

            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
                Post Job
            </button>
        </form>
    );
}
