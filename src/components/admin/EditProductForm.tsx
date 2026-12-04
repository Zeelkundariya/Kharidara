"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  updateProductAction,
  type ProductActionState,
} from "@/app/admin/actions";
import type { Product } from "@/types/product";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-xl bg-[#4A1525] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#380F1B] disabled:opacity-60"
    >
      {pending ? "Updating..." : "Save Changes"}
    </button>
  );
}

const initialState: ProductActionState = {
  success: false,
  message: "",
};

export default function EditProductForm({ product }: { product: Product }) {
  const updateWithId = updateProductAction.bind(null, product.id);
  const [state, formAction] = useActionState(updateWithId, initialState);

  const valueOf = (key: keyof Product) => {
    if (state.values && key in state.values) {
      return state.values[key];
    }
    return String(product[key] ?? "");
  };

  return (
    <form
      action={formAction}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
    >
      {state.message ? (
        <div
          role="alert"
          className={`rounded-lg px-4 py-3 text-sm ${
            state.success
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {state.message}
        </div>
      ) : null}

      <div>
        <label
          htmlFor="edit-name"
          className="block text-sm font-medium text-slate-700"
        >
          Product Name
        </label>
        <input
          id="edit-name"
          name="name"
          defaultValue={valueOf("name")}
          required
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {state.fieldErrors?.name?.[0] ? (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {state.fieldErrors.name[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="edit-description"
          className="block text-sm font-medium text-slate-700"
        >
          Description
        </label>
        <textarea
          id="edit-description"
          name="description"
          rows={3}
          defaultValue={valueOf("description")}
          required
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {state.fieldErrors?.description?.[0] ? (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {state.fieldErrors.description[0]}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="edit-price"
            className="block text-sm font-medium text-slate-700"
          >
            Price (₹)
          </label>
          <input
            id="edit-price"
            name="price"
            type="number"
            step="0.01"
            defaultValue={valueOf("price")}
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {state.fieldErrors?.price?.[0] ? (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.price[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="edit-stock"
            className="block text-sm font-medium text-slate-700"
          >
            Stock Quantity
          </label>
          <input
            id="edit-stock"
            name="stock"
            type="number"
            defaultValue={valueOf("stock")}
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {state.fieldErrors?.stock?.[0] ? (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.stock[0]}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="edit-category"
            className="block text-sm font-medium text-slate-700"
          >
            Category
          </label>
          <input
            id="edit-category"
            name="category"
            defaultValue={valueOf("category")}
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {state.fieldErrors?.category?.[0] ? (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.category[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="edit-subCategory"
            className="block text-sm font-medium text-slate-700"
          >
            Subcategory
          </label>
          <input
            id="edit-subCategory"
            name="subCategory"
            defaultValue={valueOf("subCategory")}
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {state.fieldErrors?.subCategory?.[0] ? (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.subCategory[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="edit-brand"
            className="block text-sm font-medium text-slate-700"
          >
            Brand
          </label>
          <input
            id="edit-brand"
            name="brand"
            defaultValue={valueOf("brand")}
            required
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {state.fieldErrors?.brand?.[0] ? (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.brand[0]}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="edit-imageUrl"
          className="block text-sm font-medium text-slate-700"
        >
          Image URL
        </label>
        <input
          id="edit-imageUrl"
          name="imageUrl"
          defaultValue={valueOf("imageUrl")}
          required
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {state.fieldErrors?.imageUrl?.[0] ? (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {state.fieldErrors.imageUrl[0]}
          </p>
        ) : null}
      </div>

      <SubmitButton />
    </form>
  );
}
