"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

const CATEGORIES = ["All", "Food", "Transport", "Health", "Education", "Shopping", "Entertainment", "Utilities", "Other"];

export default function ExpenseFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const category = searchParams.get("category") || "All";
    const startDate = searchParams.get("startDate") || "";
    const endDate = searchParams.get("endDate") || "";

    const updateParam = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        params.set("page", "1");
        router.push(`${pathname}?${params.toString()}`);
    };

    const clearFilters = () => {
        router.push(pathname);
    };

    const hasActiveFilters = category !== "All" || startDate || endDate;

    return (
        <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-medium text-[#a1a1aa] uppercase tracking-wider">Filters</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                    <label className="block text-xs text-[#a1a1aa] mb-1.5">Category</label>
                    <select
                        value={category}
                        onChange={(e) => updateParam("category", e.target.value === "All" ? "" : e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 focus:border-[#4b93ff] focus:outline-none transition-colors"
                    >
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs text-[#a1a1aa] mb-1.5">Start Date</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => updateParam("startDate", e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 focus:border-[#4b93ff] focus:outline-none transition-colors"
                    />
                </div>
                <div>
                    <label className="block text-xs text-[#a1a1aa] mb-1.5">End Date</label>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => updateParam("endDate", e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 focus:border-[#4b93ff] focus:outline-none transition-colors"
                    />
                </div>
            </div>
            {hasActiveFilters && (
                <button
                    onClick={clearFilters}
                    className="mt-3 text-xs text-[#4b93ff] hover:underline"
                >
                    Clear all filters
                </button>
            )}
        </div>
    );
}
