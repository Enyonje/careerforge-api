"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

// ✅ Configure axios instance with backend baseURL
const api = axios.create({
    baseURL: "http://localhost:4000/v1",
    withCredentials: true, // allow cookies if backend uses them
    headers: {
        "Content-Type": "application/json",
    },
});

export default function Login() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // ✅ Call backend login endpoint
            const res = await api.post("/auth/login", {
                username,
                password,
            });

            const { access_token } = res.data;
            localStorage.setItem("token", access_token);

            // ✅ Fetch profile with token
            const profileRes = await api.post(
                "/auth/profile",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${access_token}`,
                    },
                }
            );

            localStorage.setItem("user", JSON.stringify(profileRes.data));

            router.push("/dashboard");
        } catch (err: any) {
            setError(
                err.response?.data?.message || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow-md w-96"
            >
                <h2 className="text-2xl font-bold mb-4">Log in</h2>

                {error && <p className="text-red-500 mb-2">{error}</p>}

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full border px-3 py-2 rounded"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border px-3 py-2 rounded"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}
