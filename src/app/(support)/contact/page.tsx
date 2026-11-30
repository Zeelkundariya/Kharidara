import ContactForm from "@/components/ContactForm";
import HomeNav from "@/components/HomeNav";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6">
        <HomeNav />
      </div>
      <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
      <p className="mt-2 text-slate-600">
        Have a question about an order or product? Reach out to the Kharidara
        support team.
      </p>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-700">Email: support@kharidara.com</p>
        <p className="mt-1 text-sm text-slate-700">
          Hours: Monday – Saturday, 9:00 AM – 6:00 PM
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
