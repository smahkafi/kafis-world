"use client";

import { useState } from "react";
import Link from "next/link";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!data.success) {
        setErrorMessage(data.message || "Request failed");
        return;
      }

      setSuccess(true);
    } catch (error) {
      setErrorMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">
        <h1 className="mb-6 text-2xl font-bold">Forgot Password</h1>

        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-2xl bg-slate-900 px-4 py-4 outline-none"
            />

            {errorMessage && (
              <div className="text-red-400 text-sm">{errorMessage}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-blue-600 py-4 font-semibold"
            >
              {loading ? "Processing..." : "Send Reset Link"}
            </button>
          </form>
        ) : (
          <div className="text-center">
            <p className="text-green-400 font-semibold">
              If this email exists, a reset link has been sent.
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Please check your email to reset your password.
            </p>

            <Link
              href="/login"
              className="mt-4 inline-block text-blue-400"
            >
              Back to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}