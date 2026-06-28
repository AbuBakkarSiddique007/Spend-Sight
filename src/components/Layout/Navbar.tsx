"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const Navbar = () => {
    const { data: session } = useSession();

    return (
        <div className="flex items-center justify-between px-6 py-4 bg-[#141414] border-b border-[#2a2a2a] sticky top-0 z-50">
            <div className="flex items-center gap-8">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    <span className="text-white">Spend</span><span className="text-[#4b93ff]">Sight</span>
                </Link>

                {session && (
                    <div className="hidden md:flex items-center gap-6">
                        <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            Dashboard
                        </Link>
                        <Link href="/expenses" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            Expenses
                        </Link>
                    </div>
                )}
            </div>

            <div className="flex items-center gap-3">
                {session ? (
                    <button
                        onClick={() => signOut({ callbackUrl: '/' })}
                        className="px-4 py-2 text-sm font-medium text-white bg-transparent border border-[#3f3f46] rounded-lg hover:bg-[#27272a] transition-colors"
                    >
                        Log out
                    </button>
                ) : (
                    <>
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
                    </>
                )}
            </div>
        </div>
    );
};

export default Navbar;