
import React from "react";
import Logo from "@/components/ui/Logo";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  visualTitle: string;
  visualDescription: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  visualTitle,
  visualDescription,
}: AuthLayoutProps) {
  return (
    <main className="min-h-screen bg-[#F6FBF8] p-5 md:p-10">
      <div className="mx-auto grid min-h-[85vh] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* LEFT SIDE */}
        <section className="flex flex-col justify-center px-8 py-12 md:px-16">
          <Logo className="mb-12" />

          <h1 className="mb-3 text-4xl font-bold text-[#173C35]">
            {title}
          </h1>

          <p className="mb-9 text-gray-500">
            {subtitle}
          </p>

          {children}
        </section>

        {/* RIGHT SIDE */}
        <section className="relative hidden flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#DFF5E6] to-[#B7E5CB] p-12 text-center md:flex">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/40" />

          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#4CAF7A]/20" />

          <div className="relative">
            <div className="mb-8 text-8xl">🏔️</div>

            <div className="mb-8 text-6xl">🧑🏻‍🤝‍🧑🏼</div>

            <h2 className="mb-4 text-3xl font-bold text-[#18584A]">
              {visualTitle}
            </h2>

            <p className="leading-relaxed text-[#376B58]">
              {visualDescription}
            </p>
          </div>

        </section>
      </div>
    </main>
  );
}
