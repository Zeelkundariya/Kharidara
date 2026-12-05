export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold text-[#24181B]">Terms &amp; Conditions</h1>
      <p className="mt-2 text-sm text-[#6E5D61]">
        Please review our store policies before placing an order on Kharidara.
      </p>
      <ul className="mt-6 list-disc space-y-2 rounded-2xl border border-[#E8DFDC] bg-white p-6 pl-10 text-sm text-[#24181B] shadow-xs">
        <li>All prices are listed in Indian Rupees (INR ₹) unless specified otherwise.</li>
        <li>Standard shipping takes 3 to 5 business days.</li>
        <li>Unused items can be returned within 14 days of delivery.</li>
      </ul>
    </div>
  );
}
