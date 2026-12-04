
import Link from "next/link";

const features = [
  {
    icon: "📅",
    title: "Create plans",
    description: "Organize trips, getaways and activities.",
  },
  {
    icon: "👥",
    title: "Invite friends",
    description: "Share a code or link and plan together.",
  },
  {
    icon: "✓",
    title: "Manage activities",
    description: "Add, edit and organize everything in one place.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F6FBF8] text-[#173C35]">

      {/* NAVBAR */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-bold text-[#18584A]">
          📅 PlanTogether
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-[#4CAF7A]">
            Home
          </Link>
          <a href="#about" className="hover:text-[#4CAF7A]">
            About
          </a>
          <Link href="/login" className="hover:text-[#4CAF7A]">
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-[#18584A] px-5 py-2.5 text-white hover:bg-[#4CAF7A]"
          >
            Sign up
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">

        <div>
          <span className="mb-5 inline-block rounded-full bg-[#DFF5E6] px-4 py-2 text-sm font-semibold text-[#18584A]">
            Make plans happen together
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Plan trips, activities and events{" "}
            <span className="text-[#4CAF7A]">together.</span>
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-gray-600">
            A simple way to organize plans with your friends.
            Create plans, invite people and enjoy every moment together.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/register"
              className="rounded-full bg-[#18584A] px-7 py-3.5 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-[#4CAF7A]"
            >
              Get started →
            </Link>

            <Link
              href="/discover"
              className="rounded-full border border-[#18584A] px-7 py-3.5 font-semibold text-[#18584A] transition hover:bg-[#DFF5E6]"
            >
              Discover public plans
            </Link>
          </div>
        </div>

        {/* HERO ILLUSTRATION PLACEHOLDER */}
        <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#DFF5E6] to-[#B7E5CB] p-8">

          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/40" />
          <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-[#4CAF7A]/20" />

          <div className="relative text-center">
            <div className="mb-5 text-8xl">🏔️</div>
            <div className="text-6xl">🧑🏻‍🤝‍🧑🏼</div>
            <p className="mt-6 font-semibold text-[#18584A]">
              Your next adventure starts here
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="about" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">
              Everything you need to plan together
            </h2>
            <p className="text-gray-500">
              Less organizing stress, more moments together.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-[#E5F0E9] bg-[#F6FBF8] p-8 text-center transition hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mb-5 text-4xl">{feature.icon}</div>

                <h3 className="mb-3 text-xl font-bold text-[#18584A]">
                  {feature.title}
                </h3>

                <p className="leading-relaxed text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#18584A] px-6 py-8 text-center text-white">
        <p className="mb-2 text-xl font-bold">PlanTogether</p>
        <p className="text-sm text-white/70">
          Plan, organize and enjoy together.
        </p>
      </footer>

    </main>
  );
}
