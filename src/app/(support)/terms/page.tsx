export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Terms & Conditions</h1>
      <p className="mt-2 text-slate-600">
        Please review our store policies before placing an order on Kharidara.
      </p>
      <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-slate-700">
        <li>All prices are listed in USD unless specified otherwise.</li>
        <li>Standard shipping takes 3 to 5 business days.</li>
        <li>Unused items can be returned within 14 days of delivery.</li>
      </ul>
    </div>
  );
}
