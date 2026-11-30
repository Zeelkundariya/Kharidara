import ProductSidebar from "@/components/layout/ProductSidebar";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-8 md:flex-row md:items-start">
      <ProductSidebar />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
