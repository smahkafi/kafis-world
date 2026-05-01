"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export default function ResetPasswordPage() {
  const router = useRouter();
  const params = useParams();

  const token = params?.token;

  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    if (form.password.length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch(
        `${API_BASE}/auth/reset-password/${token}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            newPassword: form.password,
          }),
        }
      );

      const data = await res.json();

      if (!data.success) {
        setErrorMessage(data.message || "Reset failed");
        return;
      }

      setSuccess(true);

      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (error) {
      setErrorMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">
        <h1 className="mb-6 text-2xl font-bold">Reset Password</h1>

        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="New password"
              required
              className="w-full rounded-2xl bg-slate-900 px-4 py-4 outline-none"
            />

            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              required
              className="w-full rounded-2xl bg-slate-900 px-4 py-4 outline-none"
            />

            {errorMessage && (
              <div className="text-red-400 text-sm">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-blue-600 py-4 font-semibold"
            >
              {loading ? "Processing..." : "Reset Password"}
            </button>
          </form>
        ) : (
          <div className="text-green-400 text-center">
            Password reset successful! Redirecting to login...
          </div>
        )}
      </div>
    </div>
  );
}