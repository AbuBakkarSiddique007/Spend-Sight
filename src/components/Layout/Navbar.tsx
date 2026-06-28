"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const { data: session } = useSession();
    const pathname = usePathname();

    const getInitials = (name?: string | null, email?: string | null) => {
        if (name) {
            const parts = name.split(" ");
            if (parts.length > 1) {
                return (parts[0][0] + parts[1][0]).toUpperCase();
            }
            return name.substring(0, 2).toUpperCase();
        }
        if (email) {
            return email.substring(0, 2).toUpperCase();
        }
        return "U";
    };

    return (
        <div className="flex items-center justify-between px-6 py-4 bg-[#141414] border-b border-[#2a2a2a] sticky top-0 z-50">
            <div className="flex items-center gap-8">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    <span className="text-white">Spend</span><span className="text-[#4b93ff]">Sight</span>
                </Link>

                {session && (
                    <div className="hidden md:flex items-center gap-2">
                        <Link 
                            href="/dashboard" 
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                pathname === "/dashboard"
                                ? "bg-[#2a2a2a] text-white"
                                : "text-gray-300 hover:text-white hover:bg-[#18181b]"
                            }`}
                        >
                            Dashboard
                        </Link>
                        <Link 
                            href="/expenses" 
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                pathname === "/expenses"
                                ? "bg-[#2a2a2a] text-white"
                                : "text-gray-300 hover:text-white hover:bg-[#18181b]"
                            }`}
                        >
                            Expenses
                        </Link>
                    </div>
                )}
            </div>

            <div className="flex items-center gap-4">
                {session ? (
                    <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {(session?.user as any)?.role === "admin" && (
                            <Link href="/admin" className="px-2.5 py-1 text-xs font-bold text-red-500 bg-[#3f0f0f] rounded-full border border-red-900/50 hover:bg-red-900/40 transition-colors cursor-pointer">
                                Admin
                            </Link>
                        )}
                        <div className="w-8 h-8 rounded-full bg-[#0a2342] flex items-center justify-center text-[#4b93ff] text-sm font-bold border border-[#4b93ff]/30 shadow-sm cursor-pointer hover:opacity-80 transition-opacity">
                            {getInitials(session.user?.name, session.user?.email)}
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <Link
                            href="/login"
                            className="px-4 py-2 text-sm font-medium text-white bg-transparent border border-[#3f3f46] rounded-lg hover:bg-[#27272a] transition-colors"
                        >
                            Log in
                        </Link>
                        <Link
                            href="/register"
                            className="px-4 py-2 text-sm font-medium text-white bg-[#4b93ff] border border-transparent rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            Get started
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Navbar;