import { Suspense } from "react";
import Image from "next/image";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import LoginForm from "@/components/auth/LoginForm";

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  const googleEnabled = Boolean(
    process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
  );

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <div className="grid overflow-hidden rounded-3xl border border-[#E8DFDC] bg-white shadow-sm md:grid-cols-12">
        <div className="flex flex-col justify-between bg-[#4A1525] p-8 text-white sm:p-10 md:col-span-5">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logo.svg"
                alt="Kharidara"
                width={36}
                height={36}
              />
              <span className="text-xl font-bold tracking-tight">
                Kharidara
              </span>
            </div>

            <h2 className="mt-8 text-2xl font-bold leading-snug sm:text-3xl">
              Curated Indian Brands, Delivered Simply
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF7F5]/80">
              Sign in to manage your shopping bag, place express orders in INR,
              and track deliveries in real time.
            </p>
          </div>

          <div className="mt-8 space-y-3 border-t border-white/15 pt-6 text-xs text-[#FAF7F5]/85">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#E0876A]" />
              <span>Free shipping on orders above ₹999</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#E0876A]" />
              <span>Authentic Indian electronics, fashion &amp; craft</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#E0876A]" />
              <span>14-day hassle-free returns</span>
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10 md:col-span-7">
          <Suspense
            fallback={
              <div className="py-10 text-center text-sm text-[#6E5D61]">
                Loading sign-in form...
              </div>
            }
          >
            <LoginForm googleEnabled={googleEnabled} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
