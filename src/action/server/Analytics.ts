"use server"

import { dbConnect, collections } from "@/lib/dbConnect";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const getSessionUser = async () => {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) return null;

    return await dbConnect(collections.USER).findOne({ email: session.user.email });
};

export const getSummaryStats = async () => {
    try {
        const user = await getSessionUser();
        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const userId = user._id.toString();
        const expenses = dbConnect(collections.EXPENSES);

        // Total spending
        const totalAgg = await expenses.aggregate([
            {
                $match:
                {
                    userId
                }
            },
            {
                $group:
                {
                    _id: null,
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]).toArray();

        const total = totalAgg.length > 0 ? totalAgg[0].total : 0;

        // This month's spending
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        const monthAgg = await expenses.aggregate([
            { 
                $match: {
                    userId,
                    expenseDate: {
                        $gte: startOfMonth
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]).toArray();

        const thisMonth = monthAgg.length > 0 ? monthAgg[0].total : 0;

        return {
            success: true,
            data: {
                total,
                thisMonth
            }
        };

    } catch (error) {
        console.error("getSummaryStats error:", error);
        return {
            success: false,
            message: "Failed to fetch summary stats"
        };
    }
};

export const getCategoryBreakdown = async () => {
    try {
        const user = await getSessionUser();

        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const userId = user._id.toString();

        const data = await dbConnect(collections.EXPENSES).aggregate([
            { 
                $match: 
                { 
                    userId 
                } 
            },
            { 
                $group: 
                { 
                    _id: "$category",
                    total: { 
                        $sum: "$amount" 
                    } 
                } 
            },
            { 
                $sort: 
                { 
                    total: -1 
                } 
            }
        ]).toArray();

        const formatted = data.map(d => ({
            name: d._id,
            value: d.total
        }));

        return {
            success: true,
            data: formatted
        };

    } catch (error) {
        console.error("getCategoryBreakdown error:", error);
        return { success: false, message: "Failed to fetch category breakdown" };
    }
};

export const getMonthlyTrend = async () => {
    try {
        const user = await getSessionUser();

        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const userId = user._id.toString();

        const now = new Date();
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(now.getMonth() - 5);
        sixMonthsAgo.setDate(1);
        sixMonthsAgo.setHours(0, 0, 0, 0);

        const data = await dbConnect(collections.EXPENSES).aggregate([
            { 
                $match: 
                { 
                    userId, 
                    expenseDate: { $gte: sixMonthsAgo } 
                } 
            },
            {
                $group: {
                    _id: {
                        year: { $year: "$expenseDate" },
                        month: { $month: "$expenseDate" }
                    },
                    total: { $sum: "$amount" }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]).toArray();


        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        const formatted = [];

        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(now.getMonth() - i);

            const m = d.getMonth() + 1;
            const y = d.getFullYear();

            const found = data.find(item => item._id.year === y && item._id.month === m);

            formatted.push({
                name: `${months[m - 1]} ${y.toString().slice(-2)}`,
                total: found ? found.total : 0
            });
        }

        return {
            success: true,
            data: formatted
        };

    } catch (error) {
        console.error("getMonthlyTrend error:", error);
        return {
            success: false,
            message: "Failed to fetch monthly trend"
        };
    }
};

export const getRecentTransactions = async (limit = 5) => {
    try {
        const user = await getSessionUser();
        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const userId = user._id.toString();

        const expenses = await dbConnect(collections.EXPENSES)
            .find({ userId })
            .sort({ expenseDate: -1, createdAt: -1 })
            .limit(limit)
            .toArray();

        const plainExpenses = expenses.map(exp => ({
            ...exp,
            _id: exp._id.toString(),
            expenseDate: exp.expenseDate instanceof Date ? exp.expenseDate.toISOString() : String(exp.expenseDate),
            createdAt: exp.createdAt instanceof Date ? exp.createdAt.toISOString() : String(exp.createdAt ?? ""),
        }));

        return {
            success: true,
            data: plainExpenses
        };
        
    } catch (error) {
        console.error("getRecentTransactions error:", error);
        return {
            success: false,
            message: "Failed to fetch recent transactions"
        };
    }
};
