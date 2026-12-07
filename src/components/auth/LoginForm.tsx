"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

type AuthView = "signin" | "signup";
type LoginRole = "user" | "admin";

export default function LoginForm({
  googleEnabled = false,
}: {
  googleEnabled?: boolean;
}) {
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

      {!(view === "signin" && role === "admin") ? (
        <>
          <div className="relative my-5 flex items-center">
            <div className="grow border-t border-[#E8DFDC]" />
            <span className="mx-3 text-[11px] font-medium uppercase tracking-wider text-[#6E5D61]">
              Or continue with
            </span>
            <div className="grow border-t border-[#E8DFDC]" />
          </div>

          <button
            type="button"
            onClick={() => {
              if (!googleEnabled) {
                setError(
                  "Add AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET in .env.local to enable Google OAuth."
                );
                return;
              }
              void signIn("google", { callbackUrl: callbackUrl || "/dashboard" });
            }}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E8DFDC] bg-white px-4 py-2.5 text-sm font-medium text-[#24181B] transition hover:border-[#4A1525] hover:bg-[#FAF7F5]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Google</span>
          </button>
        </>
      ) : null}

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
