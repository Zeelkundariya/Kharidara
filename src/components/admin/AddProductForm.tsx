"use client";

import { useActionState, startTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createProductAction,
  type ProductActionState,
} from "@/app/admin/actions";
import {
  productSchema,
  type ProductInput,
} from "@/lib/validations/product.schema";

const initialState: ProductActionState = {
  success: false,
  message: "",
};

export default function AddProductForm() {
  const [state, formAction, isPending] = useActionState(
    createProductAction,
    initialState
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: state.values?.name || "",
      description: state.values?.description || "",
      price: Number(state.values?.price) || 999,
      category: state.values?.category || "electronics",
      subCategory: state.values?.subCategory || "earphone",
      brand: state.values?.brand || "boAt",
      stock: Number(state.values?.stock) || 10,
      imageUrl: state.values?.imageUrl || "/images/products/boat-earbuds.jpg",
    },
  });

  const onValidSubmit = (data: ProductInput) => {
    const formData = new FormData();
    formData.set("name", data.name);
    formData.set("description", data.description);
    formData.set("price", String(data.price));
    formData.set("category", data.category);
    formData.set("subCategory", data.subCategory);
    formData.set("brand", data.brand);
    formData.set("stock", String(data.stock));
    formData.set("imageUrl", data.imageUrl);

    startTransition(() => {
      formAction(formData);
      reset();
    });
  };

  const getFieldError = (field: keyof ProductInput) => {
    return errors[field]?.message || state.fieldErrors?.[field]?.[0];
  };

  return (
    <form
      onSubmit={handleSubmit(onValidSubmit)}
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
          htmlFor="name"
          className="block text-sm font-medium text-slate-700"
        >
          Product Name <span className="text-red-600">*</span>
        </label>
        <input
          id="name"
          {...register("name")}
          aria-describedby={getFieldError("name") ? "name-error" : undefined}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {getFieldError("name") ? (
          <p id="name-error" role="alert" className="mt-1 text-xs text-red-600">
            {getFieldError("name")}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-700"
        >
          Description <span className="text-red-600">*</span>
        </label>
        <textarea
          id="description"
          rows={3}
          {...register("description")}
          aria-describedby={
            getFieldError("description") ? "description-error" : undefined
          }
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {getFieldError("description") ? (
          <p
            id="description-error"
            role="alert"
            className="mt-1 text-xs text-red-600"
          >
            {getFieldError("description")}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="price"
            className="block text-sm font-medium text-slate-700"
          >
            Price (₹) <span className="text-red-600">*</span>
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            {...register("price", { valueAsNumber: true })}
            aria-describedby={
              getFieldError("price") ? "price-error" : undefined
            }
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {getFieldError("price") ? (
            <p
              id="price-error"
              role="alert"
              className="mt-1 text-xs text-red-600"
            >
              {getFieldError("price")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="stock"
            className="block text-sm font-medium text-slate-700"
          >
            Stock Quantity <span className="text-red-600">*</span>
          </label>
          <input
            id="stock"
            type="number"
            {...register("stock", { valueAsNumber: true })}
            aria-describedby={
              getFieldError("stock") ? "stock-error" : undefined
            }
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {getFieldError("stock") ? (
            <p
              id="stock-error"
              role="alert"
              className="mt-1 text-xs text-red-600"
            >
              {getFieldError("stock")}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-slate-700"
          >
            Category <span className="text-red-600">*</span>
          </label>
          <input
            id="category"
            {...register("category")}
            aria-describedby={
              getFieldError("category") ? "category-error" : undefined
            }
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {getFieldError("category") ? (
            <p
              id="category-error"
              role="alert"
              className="mt-1 text-xs text-red-600"
            >
              {getFieldError("category")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="subCategory"
            className="block text-sm font-medium text-slate-700"
          >
            Subcategory <span className="text-red-600">*</span>
          </label>
          <input
            id="subCategory"
            {...register("subCategory")}
            aria-describedby={
              getFieldError("subCategory") ? "subCategory-error" : undefined
            }
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {getFieldError("subCategory") ? (
            <p
              id="subCategory-error"
              role="alert"
              className="mt-1 text-xs text-red-600"
            >
              {getFieldError("subCategory")}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="brand"
            className="block text-sm font-medium text-slate-700"
          >
            Brand <span className="text-red-600">*</span>
          </label>
          <input
            id="brand"
            {...register("brand")}
            aria-describedby={
              getFieldError("brand") ? "brand-error" : undefined
            }
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {getFieldError("brand") ? (
            <p
              id="brand-error"
              role="alert"
              className="mt-1 text-xs text-red-600"
            >
              {getFieldError("brand")}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="imageUrl"
          className="block text-sm font-medium text-slate-700"
        >
          Image URL <span className="text-red-600">*</span>
        </label>
        <input
          id="imageUrl"
          {...register("imageUrl")}
          aria-describedby={
            getFieldError("imageUrl") ? "imageUrl-error" : undefined
          }
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {getFieldError("imageUrl") ? (
          <p
            id="imageUrl-error"
            role="alert"
            className="mt-1 text-xs text-red-600"
          >
            {getFieldError("imageUrl")}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-xl bg-[#4A1525] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#380F1B] disabled:opacity-60"
      >
        {isPending ? "Saving Product..." : "Add Product"}
      </button>
    </form>
  );
}
