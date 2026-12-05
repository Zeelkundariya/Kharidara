import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold text-[#24181B]">Contact Us</h1>
      <p className="mt-2 text-sm text-[#6E5D61]">
        Have a question about an order or product? Reach out to the Kharidara
        support team.
      </p>
      <div className="mt-6 rounded-2xl border border-[#E8DFDC] bg-white p-6 shadow-xs">
        <p className="text-sm text-[#24181B]">
          Email: <span className="font-semibold text-[#4A1525]">support@kharidara.com</span>
        </p>
        <p className="mt-1 text-sm text-[#6E5D61]">
          Hours: Monday – Saturday, 9:00 AM – 6:00 PM
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
