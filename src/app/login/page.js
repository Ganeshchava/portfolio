"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import API from "@/services/api";

export default function LoginPage() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        email: "",
        password: "",
    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await API.post(

                "/auth/login",

                formData
            );

            console.log(response.data);

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            router.push("/dashboard");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

            <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8">

                <div className="mb-8 text-center">

                    <h1 className="text-4xl font-bold text-slate-800">

                        SIP Tracker

                    </h1>

                    <p className="text-slate-500 mt-2">

                        Portfolio Valuation System

                    </p>
                </div>

                <form
                    onSubmit={handleLogin}
                    className="space-y-5"
                >

                    <div>

                        <label className="block mb-2 text-sm font-medium text-slate-700">

                            Email

                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>

                        <label className="block mb-2 text-sm font-medium text-slate-700">

                            Password

                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-semibold"
                    >
                        {
                            loading
                            ? "Logging in..."
                            : "Login"
                        }
                    </button>
                </form>
            </div>
        </div>
    );
}