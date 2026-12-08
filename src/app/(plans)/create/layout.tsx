import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { auth } from '@/auth/auth';

export const instant = false;

export const metadata: Metadata = {
	title: 'Create Plan',
	description: 'Create a new public or private plan with activities'
};

// The create page is a client component, so the metadata
// and the session check go here (a server component)
export default async function CreateLayout({
	children
}: {
	children: React.ReactNode;
}) {
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		redirect('/login');
	}

	return children;
}