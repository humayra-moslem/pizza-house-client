"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import GoogleAuthButton from "@/components/shared/GoogleAuthButton";
import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const result = await authClient.signIn.email({
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      callbackURL: "/",
    });
    setIsSubmitting(false);
    if (result.error) {
      setError(
        result.error.message || "Unable to sign in. Please check your details.",
      );
      return;
    }
    router.push("/");
    router.refresh();
  };

  const handleGoogleSignIn = async () => {
    setError("");
    const result = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
    if (result.error)
      setError(result.error.message || "Google sign-in failed.");
  };

  return (
    <div>
      <div className="mb-8">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f47b20]">
          Welcome back
        </p>
        <h2 className="text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">
          Sign in to your account
        </h2>
        <p className="mt-3 text-stone-500">
          Pick up where you left off and get your favorites on the way.
        </p>
      </div>
      <GoogleAuthButton
        label="Continue with Google"
        onClick={handleGoogleSignIn}
      />
      <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-stone-400">
        <span className="h-px flex-1 bg-stone-200" />
        or
        <span className="h-px flex-1 bg-stone-200" />
      </div>
      {error && (
        <p
          role="alert"
          className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block text-sm font-semibold text-stone-700">
          Email address
          <span className="relative mt-2 block">
            <Mail
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
              size={18}
            />
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10"
            />
          </span>
        </label>
        <label className="block text-sm font-semibold text-stone-700">
          Password
          <span className="relative mt-2 block">
            <LockKeyhole
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
              size={18}
            />
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="Enter your password"
              className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10"
            />
          </span>
        </label>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-stone-500">
            <input type="checkbox" className="h-4 w-4 accent-[#c9362b]" />{" "}
            Remember me
          </label>
          <Link href="#" className="font-bold text-[#c9362b] hover:underline">
            Forgot password?
          </Link>
        </div>
        <button
          disabled={isSubmitting}
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#c9362b] font-bold text-white shadow-lg shadow-[#c9362b]/20 transition hover:bg-[#a92720] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            "Signing in..."
          ) : (
            <>
              Sign in <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>
      <p className="mt-8 text-center text-sm text-stone-500">
        New to pizza-house?{" "}
        <Link
          href="/sign-up"
          className="font-bold text-[#c9362b] hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
