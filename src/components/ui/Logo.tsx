
import Link from "next/link";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 text-2xl font-bold text-[#18584A] ${className}`}
    >
      <span className="text-3xl" aria-hidden="true">
        📅
      </span>
      <span>PlanTogether</span>
    </Link>
  );
}
