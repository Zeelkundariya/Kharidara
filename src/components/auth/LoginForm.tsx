"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

type AuthView = "signin" | "signup";
type LoginRole = "user" | "admin";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");

  const [view, setView] = useState<AuthView>("signin");
  const [role, setRole] = useState<LoginRole>("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function switchView(nextView: AuthView) {
    setView(nextView);
    setError("");
    setSuccess("");
    setPassword("");
    setConfirmPassword("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.endsWith("@gmail.com")) {
      setError("Please enter a valid @gmail.com email address.");
      return;
    }

    if (view === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      if (view === "signup") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: cleanEmail,
            password,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Could not create your account.");
          return;
        }
        setSuccess("Account created! Signing you in...");
      }

      const portal = view === "signin" ? role : "user";
      const result = await signIn("credentials", {
        email: cleanEmail,
        password,
        portal,
        redirect: false,
      });

      if (result?.error) {
        setError(
          portal === "admin"
            ? "Invalid administrator credentials or insufficient permissions."
            : "Incorrect email or password. Please try again."
        );
        return;
      }

      const targetRoute =
        callbackUrl || (portal === "admin" ? "/admin" : "/dashboard");
      router.push(targetRoute);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#24181B]">
          {view === "signin" ? "Sign in to your account" : "Create your account"}
        </h1>
        <p className="mt-1.5 text-sm text-[#6E5D61]">
          {view === "signin"
            ? "Enter your Gmail credentials to continue."
            : "Join Kharidara to shop curated Indian essentials."}
        </p>
      </div>

      {view === "signin" ? (
        <div className="mb-5 grid grid-cols-2 rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] p-1">
          <button
            type="button"
            onClick={() => {
              setRole("user");
              setError("");
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              role === "user"
                ? "bg-[#4A1525] text-white shadow-xs"
                : "text-[#6E5D61] hover:text-[#24181B]"
            }`}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => {
              setRole("admin");
              setError("");
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              role === "admin"
                ? "bg-[#4A1525] text-white shadow-xs"
                : "text-[#6E5D61] hover:text-[#24181B]"
            }`}
          >
            Administrator
          </button>
        </div>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          {error}
        </div>
      ) : null}

      {success ? (
        <div
          role="status"
          className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
        >
          {success}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        {view === "signup" ? (
          <div>
            <label
              htmlFor="auth-name"
              className="block text-xs font-semibold uppercase tracking-wide text-[#6E5D61]"
            >
              Full Name
            </label>
            <input
              id="auth-name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] bg-white px-3.5 py-2.5 text-sm text-[#24181B] placeholder:text-[#6E5D61]/55 outline-none transition focus:border-[#4A1525] focus:ring-2 focus:ring-[#4A1525]/10"
            />
          </div>
        ) : null}

        <div>
          <label
            htmlFor="auth-email"
            className="block text-xs font-semibold uppercase tracking-wide text-[#6E5D61]"
          >
            Email Address
          </label>
          <input
            id="auth-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@gmail.com"
            className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] bg-white px-3.5 py-2.5 text-sm text-[#24181B] placeholder:text-[#6E5D61]/55 outline-none transition focus:border-[#4A1525] focus:ring-2 focus:ring-[#4A1525]/10"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="auth-password"
              className="block text-xs font-semibold uppercase tracking-wide text-[#6E5D61]"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-xs font-medium text-[#4A1525] hover:underline"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <input
            id="auth-password"
            type={showPassword ? "text" : "password"}
            required
            minLength={6}
            autoComplete={
              view === "signin" ? "current-password" : "new-password"
            }
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] bg-white px-3.5 py-2.5 text-sm text-[#24181B] placeholder:text-[#6E5D61]/55 outline-none transition focus:border-[#4A1525] focus:ring-2 focus:ring-[#4A1525]/10"
          />
        </div>

        {view === "signup" ? (
          <div>
            <label
              htmlFor="auth-confirm-password"
              className="block text-xs font-semibold uppercase tracking-wide text-[#6E5D61]"
            >
              Confirm Password
            </label>
            <input
              id="auth-confirm-password"
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] bg-white px-3.5 py-2.5 text-sm text-[#24181B] placeholder:text-[#6E5D61]/55 outline-none transition focus:border-[#4A1525] focus:ring-2 focus:ring-[#4A1525]/10"
            />
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="mt-1 flex w-full items-center justify-center rounded-xl bg-[#4A1525] px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#380F1B] disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : view === "signup"
              ? "Create Account"
              : role === "admin"
                ? "Sign In to Admin"
                : "Sign In"}
        </button>
      </form>

      <div className="mt-6 border-t border-[#E8DFDC] pt-5 text-center text-sm text-[#6E5D61]">
        {view === "signin" ? (
          <>
            New to Kharidara?{" "}
            <button
              type="button"
              onClick={() => switchView("signup")}
              className="font-semibold text-[#4A1525] hover:underline"
            >
              Create an account
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => switchView("signin")}
              className="font-semibold text-[#4A1525] hover:underline"
            >
              Sign in
            </button>
          </>
        )}
      </div>
    </div>
  );
}
