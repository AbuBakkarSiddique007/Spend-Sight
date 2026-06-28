import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Link from "next/link";
import {
    getSummaryStats,
    getCategoryBreakdown,
    getMonthlyTrend,
    getRecentTransactions
} from "@/action/server/Analytics";
import StatCard from "@/components/dashboard/StatCard";
import CategoryPieChart from "@/components/dashboard/CategoryPieChart";
import MonthlyBarChart from "@/components/dashboard/MonthlyBarChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import { FiDollarSign, FiCalendar, FiArrowRight } from "react-icons/fi";


export default async function DashboardPage() {
    const session = await getServerSession(authOptions);
    if (!session) redirect("/login");

    const [statsRes, categoryRes, trendRes, recentRes] = await Promise.all([
        getSummaryStats(),
        getCategoryBreakdown(),
        getMonthlyTrend(),
        getRecentTransactions()
    ]);

    const totalSpend = statsRes.success && statsRes.data ? statsRes.data.total : 0;

    const thisMonthSpend = statsRes.success && statsRes.data ? statsRes.data.thisMonth : 0;



    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const categoryData = categoryRes.success && categoryRes.data ? (categoryRes.data as any[]) : [];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const trendData = trendRes.success && trendRes.data ? (trendRes.data as any[]) : [];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recentExpenses = recentRes.success && recentRes.data ? (recentRes.data as any[]) : [];

    return (
        <div className="min-h-[calc(100vh-8rem)] bg-[#0a0a0a] py-6 sm:py-10 px-4">
            <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">

                <div className="mb-4 sm:mb-8">
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Dashboard</h1>
                    <p className="text-[#a1a1aa] text-sm mt-1">
                        Welcome back, {session.user?.name || session.user?.email}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <StatCard
                        title="Total Spend (All Time)"
                        value={`$${totalSpend.toFixed(2)}`}
                        icon={<FiDollarSign className="w-6 h-6" />}
                    />
                    <StatCard
                        title="This Month"
                        value={`$${thisMonthSpend.toFixed(2)}`}
                        icon={<FiCalendar className="w-6 h-6" />}
                    />
                </div>


                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">

                    <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 sm:p-6">
                        <h2 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6">6-Month Trend</h2>
                        <MonthlyBarChart data={trendData} />
                    </div>


                    <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 sm:p-6">
                        <h2 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6">Category Breakdown</h2>
                        <CategoryPieChart data={categoryData} />
                    </div>
                </div>


                <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl p-4 sm:p-6">
                    <div className="flex justify-between items-center mb-4 sm:mb-6">
                        <h2 className="text-base sm:text-lg font-bold text-white">Recent Transactions</h2>
                        <Link
                            href="/expenses"
                            className="text-sm text-[#4b93ff] hover:underline inline-flex items-center gap-1"
                        >
                            View all <FiArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                    <RecentTransactions expenses={recentExpenses} />
                </div>

            </div>
        </div>
    );
}