"use client";

import { useFormStatus } from "react-dom";
import { deleteProductAction } from "@/app/admin/actions";

function DeleteButton({ name }: { name: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (!window.confirm(`Delete "${name}" permanently?`)) {
          e.preventDefault();
        }
      }}
      className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-60"
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}

export default function DeleteProductButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  const action = deleteProductAction.bind(null, id);

  return (
    <form action={action}>
      <DeleteButton name={name} />
    </form>
  );
}
