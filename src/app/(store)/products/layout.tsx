import ProductSidebar from "@/components/layout/ProductSidebar";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8">
      <ProductSidebar />
      <div className="min-w-0 w-full">{children}</div>
    </div>
  );
}
