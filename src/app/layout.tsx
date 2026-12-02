import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const inter = localFont({
	src: [
		{
			path: './font/local/Inter/Inter_18pt-Regular.ttf',
			weight: '400',
			style: 'normal'
		},
		{
			path: './font/local/Inter/Inter_18pt-Italic.ttf',
			weight: '400',
			style: 'italic'
		},
		{
			path: './font/local/Inter/Inter_18pt-SemiBold.ttf',
			weight: '600',
			style: 'normal'
		},
		{
			path: './font/local/Inter/Inter_18pt-SemiBoldItalic.ttf',
			weight: '600',
			style: 'italic'
		}
	],
	variable: '--font-inter'
});

const poppins = localFont({
	src: [
		{
			path: './font/local/Poppins/Poppins-ExtraBold.ttf',
			weight: '800',
			style: 'normal'
		},
		{
			path: './font/local/Poppins/Poppins-ExtraBoldItalic.ttf',
			weight: '800',
			style: 'italic'
		}
	],
	variable: '--font-poppins'
});

export const metadata: Metadata = {
	title: 'PlanTogether',
	description: 'Public events and collaborative private plans'
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html
			lang="en"
			className={`${inter.variable} ${poppins.variable} h-full antialiased`}
		>
			<body className="min-h-full flex flex-col">{children}</body>
		</html>
	);
}
