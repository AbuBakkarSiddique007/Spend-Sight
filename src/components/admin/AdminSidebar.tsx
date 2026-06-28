"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { FiGrid, FiUsers, FiFileText, FiLogOut } from "react-icons/fi";

const navItems = [
    { name: "Overview", path: "/admin", icon: FiGrid },
    { name: "Users", path: "/admin/users", icon: FiUsers },
    { name: "All expenses", path: "/admin/expenses", icon: FiFileText },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <>
            <div className="hidden md:flex w-[220px] bg-[#1a1a1a] border-r border-[#2a2a2a] min-h-[calc(100vh-57px)] flex-col py-5">
                <div className="px-4 mb-2">
                    <h3 className="text-xs font-semibold text-[#71717a] uppercase tracking-wider">Admin panel</h3>
                </div>

                <nav className="flex-1 px-2 space-y-0.5">
                    {navItems.map((item) => {
                        const isActive = pathname === item.path;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
                                    isActive
                                        ? "bg-[#0a2342] text-[#4b93ff]"
                                        : "text-[#a1a1aa] hover:text-white hover:bg-[#2a2a2a]"
                                }`}
                            >
                                <Icon className={`w-4 h-4 ${isActive ? "text-[#4b93ff]" : "text-[#71717a]"}`} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="px-2 mt-auto pt-4 border-t border-[#2a2a2a]">
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-[#a1a1aa] hover:text-white hover:bg-[#2a2a2a] transition-colors"
                    >
                        <FiLogOut className="w-4 h-4 text-[#71717a]" />
                        Sign out
                    </button>
                </div>
            </div>

            <div className="md:hidden bg-[#1a1a1a] border-b border-[#2a2a2a] px-2 py-1.5 flex items-center gap-1 overflow-x-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.path;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium whitespace-nowrap rounded-lg transition-colors flex-shrink-0 ${
                                isActive
                                    ? "bg-[#0a2342] text-[#4b93ff]"
                                    : "text-[#a1a1aa] hover:text-white hover:bg-[#2a2a2a]"
                            }`}
                        >
                            <Icon className="w-3.5 h-3.5" />
                            {item.name}
                        </Link>
                    );
                })}
                <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium whitespace-nowrap rounded-lg text-red-400 hover:bg-[#3f0f0f]/40 transition-colors flex-shrink-0 ml-auto"
                >
                    <FiLogOut className="w-3.5 h-3.5" />
                    Sign out
                </button>
            </div>
        </>
    );
}
