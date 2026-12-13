import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";

export default function SignUpPage() {
  return (
    <div>
      <div className="mb-8">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f47b20]">Join the table</p>
        <h2 className="text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">Create your account</h2>
        <p className="mt-3 text-stone-500">Save your details and make your next order even easier.</p>
      </div>

      <form className="space-y-4">
        <label className="block text-sm font-semibold text-stone-700">Full name<span className="relative mt-2 block"><UserRound className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} /><input name="name" type="text" autoComplete="name" required placeholder="Alex Morgan" className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10" /></span></label>
        <label className="block text-sm font-semibold text-stone-700">Email address<span className="relative mt-2 block"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} /><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10" /></span></label>
        <label className="block text-sm font-semibold text-stone-700">Password<span className="relative mt-2 block"><LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} /><input name="password" type="password" autoComplete="new-password" minLength={8} required placeholder="At least 8 characters" className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10" /></span></label>
        <label className="flex items-start gap-2 pt-1 text-xs leading-5 text-stone-500"><input type="checkbox" required className="mt-1 h-4 w-4 accent-[#c9362b]" />I agree to receive order updates and accept the Terms of Service.</label>
        <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#c9362b] font-bold text-white shadow-lg shadow-[#c9362b]/20 transition hover:bg-[#a92720]">Create account <ArrowRight size={18} /></button>
      </form>

      <p className="mt-8 text-center text-sm text-stone-500">Already have an account? <Link href="/sign-in" className="font-bold text-[#c9362b] hover:underline">Sign in</Link></p>
    </div>
  );
}
