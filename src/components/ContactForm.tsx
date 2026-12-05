"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ContactForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      router.push("/");
    }, 600);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 space-y-4 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs"
    >
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-[#24181B]"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] px-3.5 py-2 text-sm text-[#24181B] outline-none focus:border-[#4A1525]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#24181B]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          className="mt-1.5 w-full rounded-xl border border-[#E8DFDC] bg-[#FAF7F5] px-3.5 py-2 text-sm text-[#24181B] outline-none focus:border-[#4A1525]"
        />
      </div>

      <button
        type="submit"
        disabled={sent}
        className="rounded-xl bg-[#4A1525] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#380F1B] disabled:opacity-60"
      >
        {sent ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
