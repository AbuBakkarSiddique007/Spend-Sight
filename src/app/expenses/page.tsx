import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import Link from "next/link";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getExpenses } from "@/action/server/Expenses";
import ExpenseFilters from "@/components/expenses/ExpenseFilters";
import DeleteExpenseButton from "@/components/expenses/DeleteExpenseButton";
import { FiPlus, FiEdit2 } from "react-icons/fi";

const CATEGORY_COLORS: Record<string, string> = {
    Food: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    Transport: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Health: "bg-green-500/10 text-green-400 border-green-500/20",
    Education: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    Shopping: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    Entertainment: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    Utilities: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    Other: "bg-[#3f3f46]/40 text-[#a1a1aa] border-[#3f3f46]",
};

interface SearchParams {
    page?: string;
    category?: string;
    startDate?: string;
    endDate?: string;
}

export default async function ExpensesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
    const session = await getServerSession(authOptions);
    if (!session) redirect("/login");

    const params = await searchParams;
    const page = Number(params.page) || 1;
    const category = params.category || "All";
    const startDate = params.startDate || "";
    const endDate = params.endDate || "";

    const result = await getExpenses(page, 10, category, startDate, endDate);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const expenses = (result.success && result.data) ? (result.data as any[]) : [];
    const total = (result.success && result.pagination) ? result.pagination.total : 0;
    const totalPages = (result.success && result.pagination) ? result.pagination.totalPages : 1;

    const buildPageUrl = (p: number) => {
        const searchParamsBuilder = new URLSearchParams();
        if (category && category !== "All") searchParamsBuilder.set("category", category);
        if (startDate) searchParamsBuilder.set("startDate", startDate);
        if (endDate) searchParamsBuilder.set("endDate", endDate);
        searchParamsBuilder.set("page", String(p));
        return `/expenses?${searchParamsBuilder.toString()}`;
    };

    return (
        <div className="min-h-[calc(100vh-8rem)] bg-[#0a0a0a] py-6 sm:py-10 px-4">
            <div className="max-w-6xl mx-auto">

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-3">
                    <div>
                        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Expenses</h1>
                        <p className="text-[#a1a1aa] text-sm mt-0.5">
                            {total} record{total !== 1 ? "s" : ""} found
                        </p>
                    </div>
                    <Link
                        href="/expenses/new"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#4b93ff] hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors shrink-0"
                    >
                        <FiPlus className="w-4 h-4" />
                        Add Expense
                    </Link>
                </div>

                <ExpenseFilters />

                {expenses.length === 0 ? (
                    <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl py-16 text-center">
                        <p className="text-[#a1a1aa] text-sm mb-4">No expenses found.</p>
                        <Link href="/expenses/new" className="text-[#4b93ff] hover:underline text-sm">
                            Add your first expense →
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="md:hidden space-y-3">
                            {expenses.map((expense) => (
                                <div key={expense._id} className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-white truncate">{expense.title}</p>
                                            {expense.note && (
                                                <p className="text-xs text-[#71717a] mt-0.5 truncate">{expense.note}</p>
                                            )}
                                        </div>
                                        <p className="text-sm font-bold text-white shrink-0">
                                            ${typeof expense.amount === "number" ? expense.amount.toFixed(2) : "0.00"}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center gap-2">
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${CATEGORY_COLORS[expense.category] || CATEGORY_COLORS["Other"]}`}>
                                                {expense.category}
                                            </span>
                                            <span className="text-xs text-[#71717a]">
                                                {expense.expenseDate
                                                    ? new Date(expense.expenseDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                                                    : "—"}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Link
                                                href={`/expenses/${expense._id}/edit`}
                                                className="w-7 h-7 flex items-center justify-center bg-[#18181b] border border-[#2a2a2a] text-[#a1a1aa] hover:text-white rounded-lg transition-colors"
                                            >
                                                <FiEdit2 className="w-3.5 h-3.5" />
                                            </Link>
                                            <DeleteExpenseButton id={expense._id} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="hidden md:block bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-[#2a2a2a]">
                                            <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Date</th>
                                            <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Title</th>
                                            <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Category</th>
                                            <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Amount</th>
                                            <th className="text-right text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#2a2a2a]">
                                        {expenses.map((expense) => (
                                            <tr key={expense._id} className="hover:bg-[#18181b] transition-colors">
                                                <td className="px-5 py-4 text-sm text-[#a1a1aa] whitespace-nowrap">
                                                    {expense.expenseDate
                                                        ? new Date(expense.expenseDate).toLocaleDateString("en-US", {
                                                            month: "short", day: "numeric", year: "numeric"
                                                        })
                                                        : "—"}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="text-sm font-medium text-white">{expense.title}</div>
                                                    {expense.note && (
                                                        <div className="text-xs text-[#a1a1aa] mt-0.5 truncate max-w-[200px]">
                                                            {expense.note}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${CATEGORY_COLORS[expense.category] || CATEGORY_COLORS["Other"]}`}>
                                                        {expense.category}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 text-sm font-semibold text-white whitespace-nowrap">
                                                    ${typeof expense.amount === "number" ? expense.amount.toFixed(2) : "0.00"}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex justify-end items-center gap-2">
                                                        <Link
                                                            href={`/expenses/${expense._id}/edit`}
                                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#18181b] border border-[#2a2a2a] text-[#a1a1aa] hover:text-white hover:border-[#3f3f46] rounded-lg text-xs transition-colors"
                                                        >
                                                            <FiEdit2 className="w-3 h-3" />
                                                            Edit
                                                        </Link>
                                                        <DeleteExpenseButton id={expense._id} />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {totalPages > 1 && (
                            <div className="mt-4 flex justify-between items-center px-1">
                                {page > 1 ? (
                                    <Link
                                        href={buildPageUrl(page - 1)}
                                        className="px-3 py-1.5 bg-[#141414] border border-[#2a2a2a] text-sm text-[#a1a1aa] rounded-lg hover:border-[#3f3f46] hover:text-white transition-colors"
                                    >
                                        ← Previous
                                    </Link>
                                ) : (
                                    <span className="px-3 py-1.5 text-sm text-[#3f3f46] cursor-not-allowed">← Previous</span>
                                )}
                                <span className="text-xs text-[#a1a1aa]">Page {page} of {totalPages}</span>
                                {page < totalPages ? (
                                    <Link
                                        href={buildPageUrl(page + 1)}
                                        className="px-3 py-1.5 bg-[#141414] border border-[#2a2a2a] text-sm text-[#a1a1aa] rounded-lg hover:border-[#3f3f46] hover:text-white transition-colors"
                                    >
                                        Next →
                                    </Link>
                                ) : (
                                    <span className="px-3 py-1.5 text-sm text-[#3f3f46] cursor-not-allowed">Next →</span>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
