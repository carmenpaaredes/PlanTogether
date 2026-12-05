
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthLayout from '@/components/auth/AuthLayout';
import { authClient } from '@/lib/auth-client';

export default function RegisterPage() {
    const router = useRouter();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (password.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        setLoading(true);

        try {
            const result = await authClient.signUp.email({
                name,
                email,
                password,
                callbackURL: '/manage'
            });

            if (result.error) {
                setError(result.error.message || 'Unable to create your account.');
                return;
            }

            router.push('/manage?welcome=created');
            router.refresh();
        } catch {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Join PlanTogether and start organizing your next adventure."
            visualTitle="Great plans start together."
            visualDescription="Create your account, invite your friends and start planning unforgettable experiences."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                        Full name
                    </label>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        autoComplete="name"
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
                    />
                </div>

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
                        placeholder="Create a password"
                        autoComplete="new-password"
                        minLength={8}
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
                    />
                </div>

                <div>
                    <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold">
                        Confirm password
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat your password"
                        autoComplete="new-password"
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#4CAF7A] focus:ring-2 focus:ring-[#4CAF7A]/20"
                    />
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                        id="terms"
                        type="checkbox"
                        required
                        className="accent-[#18584A]"
                    />
                    <label htmlFor="terms">I agree to the terms and conditions.</label>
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
                    {loading ? 'Creating account...' : 'Create account'}
                </button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
                Already have an account?{' '}
                <Link href="/login" className="font-semibold text-[#18584A] hover:underline">
                    Log in
                </Link>
            </p>
        </AuthLayout>
    );
}
