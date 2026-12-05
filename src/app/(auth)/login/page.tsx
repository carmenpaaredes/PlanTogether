
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const result = await authClient.signIn.email({
                email,
                password,
                rememberMe,
                callbackURL: '/manage'
            });

            if (result.error) {
                setError(result.error.message || 'Unable to log in.');
                return;
            }

            router.push('/manage');
            router.refresh();
        } catch {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-[#F6FBF8] p-5 md:p-10">
            <div className="mx-auto grid min-h-[85vh] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
                <section className="flex flex-col justify-center px-8 py-12 md:px-16">
                    <Link
    href="/"
    className="mb-10 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#18584A] hover:text-[#4CAF7A]"
>
    <span>←</span>
    Back to Home
</Link>

                    <h1 className="mb-3 text-4xl font-bold text-[#173C35]">
                        Welcome back!
                    </h1>

                    <p className="mb-9 text-gray-500">
                        Log in to continue planning your next adventure.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                                Email address
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-2 block text-sm font-semibold">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
                            />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-gray-600">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="accent-[#18584A]"
                                />
                                Remember me
                            </label>
                        </div>

                        {error && (
                            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-[#18584A] py-3.5 font-semibold text-white transition hover:bg-[#4CAF7A] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? 'Logging in...' : 'Log in'}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-500">
                        Don't have an account?{' '}
                        <Link href="/register" className="font-semibold text-[#18584A] hover:underline">
                            Sign up
                        </Link>
                    </p>
                </section>

                <section className="relative hidden flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#DFF5E6] to-[#B7E5CB] p-12 text-center md:flex">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/40" />
                    <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#4CAF7A]/20" />

                    <div className="relative">
                        <div className="mb-8 text-8xl">🏔️</div>
                        <div className="mb-8 text-6xl">🧑🏻‍🤝‍🧑🏼</div>

                        <h2 className="mb-4 text-3xl font-bold text-[#18584A]">
                            Adventures are better together.
                        </h2>

                        <p className="leading-relaxed text-[#376B58]">
                            Bring your friends together, organize your plans and make every
                            moment count.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
