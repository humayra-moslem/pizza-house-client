import Link from "next/link";
import { ArrowLeft, ChefHat, Check, Clock3, MapPin } from "lucide-react";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-[#fffaf3]">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="relative hidden overflow-hidden bg-[#c9362b] px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[32px] border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[44px] border-[#f47b20]/30" />

          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-2 text-xl font-black tracking-tight">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#c9362b]">
                <ChefHat size={23} />
              </span>
              pizza<span className="text-[#ffc56d]">-house</span>
            </Link>
            <div className="mt-24 max-w-md">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#ffc56d]">Good food, good mood</p>
              <h1 className="text-5xl font-black leading-[1.05] tracking-tight">Your next favorite meal is one sign-in away.</h1>
              <p className="mt-6 text-lg leading-8 text-white/75">Order handmade favorites, save your delivery details, and follow every slice from our kitchen to your door.</p>
            </div>
          </div>

          <div className="relative grid grid-cols-3 gap-3 text-sm text-white/80">
            <div className="rounded-2xl bg-white/10 p-4"><MapPin className="mb-3 text-[#ffc56d]" size={20} /><span>Easy delivery</span></div>
            <div className="rounded-2xl bg-white/10 p-4"><Clock3 className="mb-3 text-[#ffc56d]" size={20} /><span>Track orders</span></div>
            <div className="rounded-2xl bg-white/10 p-4"><Check className="mb-3 text-[#ffc56d]" size={20} /><span>Freshly made</span></div>
          </div>
        </aside>

        <section className="flex flex-col px-5 py-8 sm:px-10 lg:px-20 lg:py-14">
          <Link href="/" className="mb-10 inline-flex w-fit items-center gap-2 text-sm font-semibold text-stone-500 transition-colors hover:text-[#c9362b]">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <div className="flex flex-1 items-center justify-center">
            <div className="w-full max-w-md">{children}</div>
          </div>
          <p className="mt-10 text-center text-xs text-stone-400">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
        </section>
      </div>
    </main>
  );
}
