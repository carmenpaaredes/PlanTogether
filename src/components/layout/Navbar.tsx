'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Logo from '@/components/ui/Logo';
import { authClient } from '@/lib/auth-client';

export default function Navbar() {
	const router = useRouter();
	const { data: session, isPending } = authClient.useSession();

	// Mobile menu (only used below the md breakpoint)
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	function closeMenu() {
		setIsMenuOpen(false);
	}

	async function handleLogout() {
		closeMenu();
		await authClient.signOut();
		router.push('/');
		router.refresh();
	}

	return (
		<header className="w-full bg-[#F6FBF8]">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
				<Logo />

				{/* Desktop navigation */}
				<nav className="hidden items-center gap-6 text-sm font-medium text-[#173C35] md:flex">
					<Link href="/" className="hover:text-[#4CAF7A]">
						Home
					</Link>

					<Link href="/#about" className="hover:text-[#4CAF7A]">
						About
					</Link>

					{!isPending && (
						<>
							{session ? (
								<>
									<Link href="/manage" className="hover:text-[#4CAF7A]">
										Dashboard
									</Link>

									<button
										onClick={handleLogout}
										className="rounded-full bg-[#18584A] px-5 py-2.5 text-white hover:bg-[#4CAF7A]"
									>
										Logout
									</button>
								</>
							) : (
								<>
									<Link href="/login" className="hover:text-[#4CAF7A]">
										Login
									</Link>

									<Link
										href="/register"
										className="rounded-full bg-[#18584A] px-5 py-2.5 text-white hover:bg-[#4CAF7A]"
									>
										Sign up
									</Link>
								</>
							)}
						</>
					)}
				</nav>

				{/* Mobile menu button */}
				<button
					type="button"
					onClick={() => setIsMenuOpen(open => !open)}
					aria-expanded={isMenuOpen}
					aria-controls="mobile-menu"
					aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
					className="rounded-xl p-2 text-[#173C35] hover:bg-[#DFF5E6] md:hidden"
				>
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						className="size-6"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
					>
						{isMenuOpen ? (
							<path d="M6 6l12 12M18 6L6 18" />
						) : (
							<path d="M4 7h16M4 12h16M4 17h16" />
						)}
					</svg>
				</button>
			</div>

			{/* Mobile navigation */}
			{isMenuOpen && (
				<nav
					id="mobile-menu"
					className="border-t border-[#DFF5E6] px-6 pb-5 pt-2 text-base font-medium text-[#173C35] md:hidden"
				>
					<div className="flex flex-col">
						<Link
							href="/"
							onClick={closeMenu}
							className="rounded-xl px-3 py-3 hover:bg-[#DFF5E6]"
						>
							Home
						</Link>

						<Link
							href="/#about"
							onClick={closeMenu}
							className="rounded-xl px-3 py-3 hover:bg-[#DFF5E6]"
						>
							About
						</Link>

						{!isPending && (
							<>
								{session ? (
									<>
										<Link
											href="/manage"
											onClick={closeMenu}
											className="rounded-xl px-3 py-3 hover:bg-[#DFF5E6]"
										>
											Dashboard
										</Link>

										<button
											onClick={handleLogout}
											className="mt-3 rounded-full bg-[#18584A] px-5 py-3 text-white hover:bg-[#4CAF7A]"
										>
											Logout
										</button>
									</>
								) : (
									<>
										<Link
											href="/login"
											onClick={closeMenu}
											className="rounded-xl px-3 py-3 hover:bg-[#DFF5E6]"
										>
											Login
										</Link>

										<Link
											href="/register"
											onClick={closeMenu}
											className="mt-3 rounded-full bg-[#18584A] px-5 py-3 text-center text-white hover:bg-[#4CAF7A]"
										>
											Sign up
										</Link>
									</>
								)}
							</>
						)}
					</div>
				</nav>
			)}
		</header>
	);
}
