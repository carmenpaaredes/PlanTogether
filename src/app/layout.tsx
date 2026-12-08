import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/components/layout/Navbar';

const inter = localFont({
	src: [
		{
			path: '../assets/fonts/Inter/Inter_18pt-Regular.ttf',
			weight: '400',
			style: 'normal'
		},
		{
			path: '../assets/fonts/Inter/Inter_18pt-Italic.ttf',
			weight: '400',
			style: 'italic'
		},
		{
			path: '../assets/fonts/Inter/Inter_18pt-SemiBold.ttf',
			weight: '600',
			style: 'normal'
		},
		{
			path: '../assets/fonts/Inter/Inter_18pt-SemiBoldItalic.ttf',
			weight: '600',
			style: 'italic'
		}
	],
	variable: '--font-inter'
});

const poppins = localFont({
	src: [
		{
			path: '../assets/fonts/Poppins/Poppins-ExtraBold.ttf',
			weight: '800',
			style: 'normal'
		},
		{
			path: '../assets/fonts/Poppins/Poppins-ExtraBoldItalic.ttf',
			weight: '800',
			style: 'italic'
		}
	],
	variable: '--font-poppins'
});

export const metadata: Metadata = {
	title: {
		default: 'PlanTogether',
		template: '%s | PlanTogether'
	},
	description: 'Collaborate on private and public plans'
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html
			lang="en"
			className={`${inter.variable} ${poppins.variable} h-full antialiased`}
		>
			<body className="min-h-full flex flex-col">
				<Navbar />
				{children}
			</body>
		</html>
	);
}
