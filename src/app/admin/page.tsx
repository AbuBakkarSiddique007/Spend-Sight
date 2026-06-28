import { redirect } from "next/navigation";
import { requireAdmin, getAdminStats, getNewUsersTrend, getAdminCategoryBreakdown } from "@/action/server/Admin";
import AdminStatCard from "@/components/admin/AdminStatCard";
import NewUsersBarChart from "@/components/admin/NewUsersBarChart";
import AdminCategoryPieChart from "@/components/admin/AdminCategoryPieChart";

export default async function AdminDashboardPage() {
    const isAdmin = await requireAdmin();
    if (!isAdmin) redirect("/dashboard");

    const [statsRes, trendRes, categoryRes] = await Promise.all([
        getAdminStats(),
        getNewUsersTrend(),
        getAdminCategoryBreakdown()
    ]);

    const stats = statsRes.success && statsRes.data 
        ? statsRes.data 
        : { users: 0, expenses: 0, totalAmount: 0 };
        
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const trendData = trendRes.success && trendRes.data ? (trendRes.data as any[]) : [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const categoryData = categoryRes.success && categoryRes.data ? (categoryRes.data as any[]) : [];

    
    const formatAmount = (num: number) => {
        if (num >= 1000000) return `৳${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `৳${(num / 1000).toFixed(1)}K`;
        return `৳${num.toFixed(2)}`;
    };

    return (
        <div className="space-y-6">
            <div className="mb-6">
                <h1 className="text-[22px] font-bold tracking-tight text-white leading-tight">Admin overview</h1>
                <p className="text-[#a1a1aa] text-[15px] mt-0.5">
                    Platform-wide statistics
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <AdminStatCard 
                    title="Total users" 
                    value={stats.users.toLocaleString()} 
                />
                <AdminStatCard 
                    title="Total expenses" 
                    value={stats.expenses.toLocaleString()} 
                />
                <AdminStatCard 
                    title="Platform total" 
                    value={formatAmount(stats.totalAmount)} 
                    valueColor="text-[#eab308]"
                />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                <div className="bg-[#2a2a2a] rounded-xl p-5">
                    <h3 className="text-[13px] font-medium text-white mb-2">Platform category breakdown</h3>
                    <AdminCategoryPieChart data={categoryData} />
                </div>
                
                <div className="bg-[#2a2a2a] rounded-xl p-5">
                    <h3 className="text-[13px] font-medium text-white mb-2">New users (last 6 months)</h3>
                    <NewUsersBarChart data={trendData} />
                </div>
            </div>
        </div>
    );
}
