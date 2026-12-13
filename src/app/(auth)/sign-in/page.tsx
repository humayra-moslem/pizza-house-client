import Link from "next/link";
import { ArrowRight, Mail, LockKeyhole } from "lucide-react";

export default function SignInPage() {
  return (
    <div>
      <div className="mb-8">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f47b20]">Welcome back</p>
        <h2 className="text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">Sign in to your account</h2>
        <p className="mt-3 text-stone-500">Pick up where you left off and get your favorites on the way.</p>
      </div>

      <form className="space-y-5">
        <label className="block text-sm font-semibold text-stone-700">
          Email address
          <span className="relative mt-2 block">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10" />
          </span>
        </label>
        <label className="block text-sm font-semibold text-stone-700">
          Password
          <span className="relative mt-2 block">
            <LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input name="password" type="password" autoComplete="current-password" required placeholder="Enter your password" className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10" />
          </span>
        </label>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-stone-500"><input type="checkbox" className="h-4 w-4 accent-[#c9362b]" /> Remember me</label>
          <Link href="#" className="font-bold text-[#c9362b] hover:underline">Forgot password?</Link>
        </div>
        <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#c9362b] font-bold text-white shadow-lg shadow-[#c9362b]/20 transition hover:bg-[#a92720]">Sign in <ArrowRight size={18} /></button>
      </form>

      <p className="mt-8 text-center text-sm text-stone-500">New to pizza-house? <Link href="/sign-up" className="font-bold text-[#c9362b] hover:underline">Create an account</Link></p>
    </div>
  );
}
