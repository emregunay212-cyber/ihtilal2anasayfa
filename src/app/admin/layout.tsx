import React from "react";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";

interface AdminLayoutProps {
	children: React.ReactNode;
}

export const metadata = {
	title: "Admin Panel · İhtilal2",
	robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: AdminLayoutProps) {
	return (
		<AdminAuthProvider>
			<div className="min-h-screen bg-darkBg text-bone">{children}</div>
		</AdminAuthProvider>
	);
}
