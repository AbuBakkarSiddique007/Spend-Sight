"use server"

import { dbConnect, collections } from "@/lib/dbConnect";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";


export const requireAdmin = async () => {
    const session = await getServerSession(authOptions);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const role = (session?.user as any)?.role;

    if (!session || role !== "admin") {
        return false;
    }

    return true;
};


export const getAdminStats = async () => {
    try {
        const isAdmin = await requireAdmin();

        if (!isAdmin) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const userCount = await dbConnect(collections.USER).countDocuments();

        const expenseCount = await dbConnect(collections.EXPENSES).countDocuments();

        const totalAgg = await dbConnect(collections.EXPENSES).aggregate([
            { 
                $group: {
                     _id: null, 
                     total: { 
                        $sum: "$amount" 
                    } 
                } 
            }
        ]).toArray();

        const totalAmount = totalAgg.length > 0 ? totalAgg[0].total : 0;

        return {
            success: true,
            data: {
                users: userCount,
                expenses: expenseCount,
                totalAmount
            }
        };
    } catch (error) {
        console.error("getAdminStats error:", error);
        return { success: false, message: "Failed to fetch admin stats" };
    }
};

export const getAllUsers = async () => {
    try {
        const isAdmin = await requireAdmin();

        if (!isAdmin) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const users = await dbConnect(collections.USER)
            .find({}, { projection: { password: 0 } })
            .sort({ createdAt: -1 })
            .toArray();

        const plainUsers = users.map(user => ({
            ...user,
            _id: user._id.toString(),
            createdAt: user.createdAt instanceof Date ? user.createdAt.toISOString() : String(user.createdAt ?? "")
        }));


        return { success: true, data: plainUsers };
    } catch (error) {
        console.error("getAllUsers error:", error);
        return { success: false, message: "Failed to fetch all users" };
    }
};

export const getAllExpenses = async (page = 1, limit = 10) => {
    try {
        const isAdmin = await requireAdmin();
        
        if (!isAdmin) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const skip = (page - 1) * limit;

        const expenses = await dbConnect(collections.EXPENSES).aggregate([
            { $sort: { createdAt: -1 } },
            { $skip: skip },
            { $limit: limit },
            { $addFields: { userObjId: { $toObjectId: "$userId" } } },
            {
                $lookup: {
                    from: collections.USER,
                    localField: "userObjId",
                    foreignField: "_id",
                    as: "userInfo"
                }
            },
            { $unwind: { path: "$userInfo", preserveNullAndEmptyArrays: true } }
        ]).toArray();

        const total = await dbConnect(collections.EXPENSES).countDocuments();

        const plainExpenses = expenses.map(exp => ({
            ...exp,
            _id: exp._id.toString(),
            userEmail: exp.userInfo ? exp.userInfo.email : exp.userId,
            expenseDate: exp.expenseDate instanceof Date ? exp.expenseDate.toISOString() : String(exp.expenseDate),
            createdAt: exp.createdAt instanceof Date ? exp.createdAt.toISOString() : String(exp.createdAt ?? ""),
            userInfo: undefined,
            userObjId: undefined
        }));

        return {
            success: true,
            data: plainExpenses,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    } catch (error) {
        console.error("getAllExpenses error:", error);
        return { success: false, message: "Failed to fetch all expenses" };
    }
};

export const getAdminCategoryBreakdown = async () => {
    try {
        const isAdmin = await requireAdmin();
        if (!isAdmin) return { success: false, message: "Unauthorized" };

        const data = await dbConnect(collections.EXPENSES).aggregate([
            { $group: { _id: "$category", total: { $sum: "$amount" } } },
            { $sort: { total: -1 } }
        ]).toArray();

        const formatted = data.map(d => ({
            name: d._id,
            value: d.total
        }));
        return { success: true, data: formatted };
    } catch (error) {
        console.error("getAdminCategoryBreakdown error:", error);
        return { success: false, message: "Failed to fetch admin category breakdown" };
    }
};

export const getNewUsersTrend = async () => {
    try {
        const isAdmin = await requireAdmin();
        if (!isAdmin) return { success: false, message: "Unauthorized" };

        const now = new Date();
        const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
        sixMonthsAgo.setHours(0, 0, 0, 0);

        const data = await dbConnect(collections.USER).aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: {
                        month: { $month: "$createdAt" },
                        year: { $year: "$createdAt" }
                    },
                    total: { $sum: 1 }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]).toArray();

        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const formatted = [];
        
        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(now.getMonth() - i);
            const m = d.getMonth() + 1; // 1-12
            const y = d.getFullYear();
            
            const found = data.find(item => item._id.year === y && item._id.month === m);
            
            formatted.push({
                name: `${months[m - 1]}`,
                total: found ? found.total : 0
            });
        }
        return { success: true, data: formatted };
    } catch (error) {
        console.error("getNewUsersTrend error:", error);
        return { success: false, message: "Failed to fetch new users trend" };
    }
};
