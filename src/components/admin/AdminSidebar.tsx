"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { FiGrid, FiUsers, FiFileText, FiLogOut } from "react-icons/fi";

export default function AdminSidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: "Overview", path: "/admin", icon: FiGrid },
        { name: "Users", path: "/admin/users", icon: FiUsers },
        { name: "All expenses", path: "/admin/expenses", icon: FiFileText },
    ];

    return (
        <div className="w-[240px] bg-[#1a1a1a] border-r border-[#2a2a2a] min-h-[calc(100vh-69px)] flex flex-col py-6">
            <div className="px-4 mb-3">
                <h3 className="text-xs font-semibold text-[#71717a]">Admin panel</h3>
            </div>
            
            <nav className="flex-1 px-2 space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.path;
                    const Icon = item.icon;
                    return (
                        <Link 
                            key={item.path} 
                            href={item.path}
                            className={`flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors rounded ${
                                isActive 
                                    ? "bg-[#0a2342] text-[#4b93ff] border-l-[3px] border-[#4b93ff] -ml-[3px]" 
                                    : "text-[#a1a1aa] hover:text-white hover:bg-[#2a2a2a] border-l-[3px] border-transparent -ml-[3px]"
                            }`}
                        >
                            <Icon className={`w-4 h-4 ${isActive ? 'text-[#4b93ff]' : 'text-[#71717a]'}`} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto px-4 mb-3">
                <h3 className="text-xs font-semibold text-[#71717a] mb-2">Account</h3>
                <div className="px-[-8px]">
                     <button
                        onClick={() => signOut({ callbackUrl: '/' })}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded text-sm font-medium text-[#a1a1aa] hover:text-white hover:bg-[#2a2a2a] transition-colors"
                    >
                        <FiLogOut className="w-4 h-4 text-[#71717a]" />
                        Sign out
                    </button>
                </div>
            </div>
        </div>
    );
}
