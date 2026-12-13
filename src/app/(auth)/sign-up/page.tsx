"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  ArrowRight,
  ImagePlus,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import GoogleAuthButton from "@/components/shared/GoogleAuthButton";
import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const imageFile = formData.get("image");
    const image =
      imageFile instanceof File && imageFile.size > 0
        ? await fileToDataUrl(imageFile)
        : undefined;
    const result = await authClient.signUp.email({
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      image,
      callbackURL: "/",
    });
    setIsSubmitting(false);
    if (result.error) {
      setError(result.error.message || "Unable to create your account.");
      return;
    }
    router.push("/");
    router.refresh();
  };

  const handleGoogleSignUp = async () => {
    setError("");
    const result = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
    if (result.error)
      setError(result.error.message || "Google sign-up failed.");
  };

  return (
    <div>
      <div className="mb-8">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f47b20]">
          Join the table
        </p>
        <h2 className="text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">
          Create your account
        </h2>
        <p className="mt-3 text-stone-500">
          Save your details and make your next order even easier.
        </p>
      </div>
      <GoogleAuthButton
        label="Sign up with Google"
        onClick={handleGoogleSignUp}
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
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-semibold text-stone-700">
          Full name
          <span className="relative mt-2 block">
            <UserRound
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
              size={18}
            />
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Alex Morgan"
              className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10"
            />
          </span>
        </label>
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
              autoComplete="new-password"
              minLength={8}
              required
              placeholder="At least 8 characters"
              className="h-12 w-full rounded-xl border border-stone-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#f47b20] focus:ring-4 focus:ring-[#f47b20]/10"
            />
          </span>
        </label>
        <label className="block text-sm font-semibold text-stone-700">
          Profile image{" "}
          <span className="font-normal text-stone-400">(optional)</span>
          <span className="relative mt-2 block">
            <ImagePlus
              className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
              size={18}
            />
            <input
              name="image"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="h-12 w-full rounded-xl border border-stone-200 bg-white py-3 pl-10 pr-2 text-xs text-stone-500 file:mr-3 file:border-0 file:bg-transparent file:font-semibold file:text-[#c9362b]"
            />
          </span>
        </label>
        <label className="flex items-start gap-2 pt-1 text-xs leading-5 text-stone-500">
          <input
            type="checkbox"
            required
            className="mt-1 h-4 w-4 accent-[#c9362b]"
          />
          I agree to receive order updates and accept the Terms of Service.
        </label>
        <button
          disabled={isSubmitting}
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#c9362b] font-bold text-white shadow-lg shadow-[#c9362b]/20 transition hover:bg-[#a92720] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            "Creating account..."
          ) : (
            <>
              Create account <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>
      <p className="mt-8 text-center text-sm text-stone-500">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-bold text-[#c9362b] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
