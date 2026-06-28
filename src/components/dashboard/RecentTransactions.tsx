import Link from "next/link";
import { FiEdit2 } from "react-icons/fi";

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


// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function RecentTransactions({ expenses }: { expenses: any[] }) {

    if (!expenses || expenses.length === 0) {
        return (
            <div className="py-8 text-center">
                <p className="text-[#a1a1aa] text-sm mb-2">No recent transactions</p>
            </div>
        );
    }

    
    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-[#2a2a2a]">
                        <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-4 py-3">Date</th>
                        <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-4 py-3">Title</th>
                        <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-4 py-3">Category</th>
                        <th className="text-right text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-4 py-3">Amount</th>
                        <th className="text-right text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-4 py-3"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a2a]">
                    {expenses.map((expense) => (
                        <tr key={expense._id} className="hover:bg-[#18181b] transition-colors">
                            <td className="px-4 py-3 text-sm text-[#a1a1aa] whitespace-nowrap">
                                {expense.expenseDate 
                                    ? new Date(expense.expenseDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }) 
                                    : "—"}
                            </td>
                            <td className="px-4 py-3">
                                <div className="text-sm font-medium text-white truncate max-w-[150px]">{expense.title}</div>
                            </td>
                            <td className="px-4 py-3">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${CATEGORY_COLORS[expense.category] || CATEGORY_COLORS["Other"]}`}>
                                    {expense.category}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-sm font-semibold text-white whitespace-nowrap text-right">
                                ${typeof expense.amount === 'number' ? expense.amount.toFixed(2) : "0.00"}
                            </td>
                            <td className="px-4 py-3 text-right">
                                <Link
                                    href={`/expenses/${expense._id}/edit`}
                                    className="inline-flex items-center justify-center p-1.5 text-[#a1a1aa] hover:text-white hover:bg-[#2a2a2a] rounded transition-colors"
                                    title="Edit"
                                >
                                    <FiEdit2 className="w-3.5 h-3.5" />
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
