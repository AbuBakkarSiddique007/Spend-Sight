"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { FiMenu, FiX, FiGrid, FiFileText, FiLogOut, FiUser } from "react-icons/fi";

const Navbar = () => {
    const { data: session } = useSession();
    const pathname = usePathname();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // useEffect(() => {
    //     setIsMobileMenuOpen(false);
    // }, [pathname]);

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };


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

    const navLinkClass = (path: string) =>
        `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${pathname === path
            ? "bg-[#2a2a2a] text-white"
            : "text-gray-300 hover:text-white hover:bg-[#18181b]"
        }`;

    return (
        <>
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#141414] border-b border-[#2a2a2a] sticky top-0 z-50">

                <div className="flex items-center gap-6">
                    <Link href="/" className="text-xl font-bold tracking-tight">
                        <span className="text-white">Spend</span><span className="text-[#4b93ff]">Sight</span>
                    </Link>

                    {session && (
                        <div className="hidden md:flex items-center gap-1">
                            <Link href="/dashboard" className={navLinkClass("/dashboard")}>
                                Dashboard
                            </Link>
                            <Link href="/expenses" className={navLinkClass("/expenses")}>
                                Expenses
                            </Link>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                    {session ? (
                        <div className="flex items-center gap-2">
                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                            {(session?.user as any)?.role === "admin" && (
                                <Link

                                    href="/admin"
                                    onClick={closeMobileMenu}

                                    className="hidden sm:block px-2.5 py-1 text-xs font-bold text-red-500 bg-[#3f0f0f] rounded-full border border-red-900/50 hover:bg-red-900/40 transition-colors"
                                >
                                    Admin
                                </Link>
                            )}

                            <div className="relative" ref={dropdownRef}>
                                <button

                                    onClick={() => setIsDropdownOpen(prev => !prev)}

                                    className="w-8 h-8 rounded-full bg-[#0a2342] flex items-center justify-center text-[#4b93ff] text-sm font-bold border border-[#4b93ff]/30 cursor-pointer hover:opacity-80 transition-opacity focus:outline-none"
                                >
                                    {getInitials(session.user?.name, session.user?.email)}
                                </button>

                                {isDropdownOpen && (
                                    <div className="absolute right-0 mt-3 w-52 bg-[#141414] border border-[#2a2a2a] rounded-xl shadow-2xl shadow-black/50 py-1 z-50">

                                        <div className="px-4 py-3 border-b border-[#2a2a2a]">
                                            <p className="text-sm font-semibold text-white truncate">{session.user?.name || "User"}</p>
                                            <p className="text-xs text-[#a1a1aa] truncate mt-0.5">{session.user?.email}</p>
                                        </div>

                                        <div className="p-1">
                                            <Link
                                                href="/dashboard"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors"
                                            >
                                                <FiGrid className="w-3.5 h-3.5 text-[#71717a]" />
                                                Dashboard
                                            </Link>
                                            <Link
                                                href="/expenses"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors"
                                            >
                                                <FiFileText className="w-3.5 h-3.5 text-[#71717a]" />
                                                Expenses
                                            </Link>

                                            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                            {(session?.user as any)?.role === "admin" && (
                                                <Link
                                                    href="/admin"
                                                    onClick={() => setIsDropdownOpen(false)}
                                                    className="flex items-center gap-2.5 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-[#3f0f0f]/50 rounded-lg transition-colors"
                                                >
                                                    <FiUser className="w-3.5 h-3.5" />
                                                    Admin Panel
                                                </Link>
                                            )}
                                            <div className="border-t border-[#2a2a2a] my-1" />
                                            <button
                                                onClick={() => {
                                                    setIsDropdownOpen(false);
                                                    signOut({ callbackUrl: "/" });
                                                }}
                                                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-[#3f0f0f]/50 rounded-lg transition-colors"
                                            >
                                                <FiLogOut className="w-3.5 h-3.5" />
                                                Log out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button

                                onClick={() => setIsMobileMenuOpen(prev => !prev)}


                                className="md:hidden w-8 h-8 flex items-center justify-center text-[#a1a1aa] hover:text-white hover:bg-[#2a2a2a] rounded-lg transition-colors"
                            >
                                {isMobileMenuOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link
                                href="/login"
                                className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-medium text-white bg-transparent border border-[#3f3f46] rounded-lg hover:bg-[#27272a] transition-colors"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className="px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-medium text-white bg-[#4b93ff] border border-transparent rounded-lg hover:bg-blue-600 transition-colors"
                            >
                                <span className="hidden sm:inline">Get started</span>
                                <span className="sm:hidden">Sign up</span>
                            </Link>
                        </div>
                    )}
                </div>
            </div>


            {isMobileMenuOpen && session && (
                <div className="md:hidden bg-[#141414] border-b border-[#2a2a2a] z-40 px-4 py-3 space-y-1">
                    <Link
                        href="/dashboard"
                        onClick={closeMobileMenu}

                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${pathname === "/dashboard" ? "bg-[#2a2a2a] text-white" : "text-gray-300 hover:text-white hover:bg-[#18181b]"
                            }`}
                    >
                        <FiGrid className="w-4 h-4" />
                        Dashboard
                    </Link>

                    <Link

                        href="/expenses"
                        onClick={closeMobileMenu}

                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${pathname === "/expenses" ? "bg-[#2a2a2a] text-white" : "text-gray-300 hover:text-white hover:bg-[#18181b]"
                            }`}
                    >
                        <FiFileText className="w-4 h-4" />
                        Expenses
                    </Link>

                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {(session?.user as any)?.role === "admin" && (
                        <Link
                            href="/admin"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-[#3f0f0f]/40 transition-colors"
                        >
                            <FiUser className="w-4 h-4" />
                            Admin Panel
                        </Link>
                    )}
                    <div className="border-t border-[#2a2a2a] pt-1 mt-1">
                        <button

                            onClick={() => {
                                closeMobileMenu();
                                signOut({ callbackUrl: "/" });
                            }}

                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-[#3f0f0f]/40 transition-colors"
                        >
                            <FiLogOut className="w-4 h-4" />
                            Log out
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;