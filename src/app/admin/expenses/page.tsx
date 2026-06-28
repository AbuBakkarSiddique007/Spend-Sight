import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin, getAllExpenses } from "@/action/server/Admin";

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

export default async function AdminExpensesPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
    const isAdmin = await requireAdmin();
    if (!isAdmin) redirect("/dashboard");

    const params = await searchParams;
    const page = Number(params.page) || 1;

    const res = await getAllExpenses(page, 15);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const expenses = res.success && res.data ? (res.data as any[]) : [];
    const totalPages = res.success && res.pagination ? res.pagination.totalPages : 1;

    return (
        <div className="space-y-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-white">All Platform Expenses</h1>
                <p className="text-[#a1a1aa] text-sm mt-1">
                    A read-only view of all expenses created across the platform.
                </p>
            </div>

            <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden">
                {expenses.length === 0 ? (
                    <div className="py-16 text-center text-[#a1a1aa] text-sm">
                        No expenses found.
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#2a2a2a]">
                                        <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Date</th>
                                        <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">User Email</th>
                                        <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Title</th>
                                        <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Category</th>
                                        <th className="text-right text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#2a2a2a]">
                                    {expenses.map((expense) => (
                                        <tr key={expense._id} className="hover:bg-[#18181b] transition-colors">
                                            <td className="px-5 py-4 text-sm text-[#a1a1aa] whitespace-nowrap">
                                                {expense.expenseDate ? new Date(expense.expenseDate).toLocaleDateString() : "—"}
                                            </td>
                                            <td className="px-5 py-4 text-xs font-medium text-[#a1a1aa]">
                                                {expense.userEmail}
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="text-sm font-medium text-white truncate max-w-[200px]">{expense.title}</div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${CATEGORY_COLORS[expense.category] || CATEGORY_COLORS["Other"]}`}>
                                                    {expense.category}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-sm font-semibold text-white whitespace-nowrap text-right">
                                                ${typeof expense.amount === "number" ? expense.amount.toFixed(2) : "0.00"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="px-5 py-4 border-t border-[#2a2a2a] flex justify-between items-center">
                                {page > 1 ? (
                                    <Link
                                        href={`/admin/expenses?page=${page - 1}`}
                                        className="px-3 py-1.5 bg-[#0a0a0a] border border-[#2a2a2a] text-sm text-[#a1a1aa] rounded-lg hover:border-[#3f3f46] hover:text-white transition-colors"
                                    >
                                        ← Previous
                                    </Link>
                                ) : (
                                    <span className="px-3 py-1.5 text-sm text-[#3f3f46] cursor-not-allowed">← Previous</span>
                                )}

                                <span className="text-xs text-[#a1a1aa]">Page {page} of {totalPages}</span>

                                {page < totalPages ? (
                                    <Link
                                        href={`/admin/expenses?page=${page + 1}`}
                                        className="px-3 py-1.5 bg-[#0a0a0a] border border-[#2a2a2a] text-sm text-[#a1a1aa] rounded-lg hover:border-[#3f3f46] hover:text-white transition-colors"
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
