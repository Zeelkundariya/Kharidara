"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfileEditor({
  initialName,
}: {
  initialName: string;
}) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not update profile.");
        return;
      }
      setMessage("Profile name updated.");
      router.refresh();
    } catch {
      setError("Network error while saving profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="mt-4 flex flex-wrap items-end gap-3">
      <div className="min-w-56 flex-1">
        <label
          htmlFor="profile-name"
          className="block text-xs font-semibold uppercase tracking-wide text-[#6E5D61]"
        >
          Display Name
        </label>
        <input
          id="profile-name"
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] px-3.5 py-2 text-sm text-[#24181B] outline-none focus:border-[#4A1525]"
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="rounded-xl bg-[#4A1525] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#380F1B] disabled:opacity-60"
      >
        {saving ? "Saving..." : "Update Profile"}
      </button>

      {message ? (
        <p className="w-full text-xs font-medium text-emerald-700">{message}</p>
      ) : null}
      {error ? (
        <p role="alert" className="w-full text-xs font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </form>
  );
}
