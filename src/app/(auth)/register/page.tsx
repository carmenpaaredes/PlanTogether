
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join PlanTogether and start organizing your next adventure."
      visualTitle="Great plans start together."
      visualDescription="Create your account, invite your friends and start planning unforgettable experiences."
    >
      <form className="space-y-5">

        {/* FULL NAME */}
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">
            Full name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            required
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
          />
        </div>

        {/* EMAIL */}
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">
            Email address
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            required
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
          />
        </div>

        {/* PASSWORD */}
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-semibold">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Create a password"
            required
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
          />
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Repeat your password"
            required
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
          />
        </div>

        {/* TERMS */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <input
            id="terms"
            type="checkbox"
            required
            className="accent-[#18584A]"
          />
          <label htmlFor="terms">
            I agree to the terms and conditions.
          </label>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full rounded-xl bg-[#18584A] py-3.5 font-semibold text-white transition hover:bg-[#4CAF7A]"
        >
          Create account
        </button>

      </form>

      {/* LOGIN LINK */}
      <p className="mt-8 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#18584A] hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
