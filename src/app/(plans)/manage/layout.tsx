import { ToastProvider } from '@/components/ui/Toast';

// The layout stays mounted when switching tabs or pages,
// so notifications survive those navigations.
export default function ManageLayout({
	children
}: {
	children: React.ReactNode;
}) {
	return <ToastProvider>{children}</ToastProvider>;
}