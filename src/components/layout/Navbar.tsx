
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Logo from '@/components/ui/Logo';
import { authClient } from '@/lib/auth-client';

export default function Navbar() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    async function handleLogout() {
        await authClient.signOut();
        router.push('/');
        router.refresh();
    }

    return (
        <header className="w-full bg-[#F6FBF8]">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                <Logo />

                <nav className="flex items-center gap-6 text-sm font-medium text-[#173C35]">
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
                                    <Link
                                        href="/manage"
                                        className="hover:text-[#4CAF7A]"
                                    >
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
                                    <Link
                                        href="/login"
                                        className="hover:text-[#4CAF7A]"
                                    >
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
            </div>
        </header>
    );
}
