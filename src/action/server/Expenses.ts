"use server"

import { dbConnect, collections } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const getSessionUser = async () => {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) return null;

    return await dbConnect(collections.USER).findOne({ email: session.user.email });
};

const getExpenses = async (page = 1, limit = 10, category = "All", startDate = "", endDate = "") => {

    console.log("Fetching expenses with filters:", {
        page,
        limit,
        category,
        startDate,
        endDate
    });

    try {
        const user = await getSessionUser();
        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const query: any = {
            userId: user._id.toString()
        };

        if (category && category !== "All") {
            query.category = category;
        }

        if (startDate || endDate) {
            query.expenseDate = {};

            if (startDate) query.expenseDate.$gte = new Date(startDate);
            if (endDate) query.expenseDate.$lte = new Date(endDate);
        }

        const skip = (page - 1) * limit;

        const expenses = await dbConnect(collections.EXPENSES)
            .find(query)
            .sort({
                expenseDate: -1,
                createdAt: -1
            })
            .skip(skip)
            .limit(limit)
            .toArray();

        const total = await dbConnect(collections.EXPENSES).countDocuments(query);

        // Serialize ObjectIds and Dates for safe Server → Client transfer
        const plainExpenses = expenses.map(exp => ({
            ...exp,
            _id: exp._id.toString(),
            expenseDate: exp.expenseDate instanceof Date ? exp.expenseDate.toISOString() : String(exp.expenseDate),
            createdAt: exp.createdAt instanceof Date ? exp.createdAt.toISOString() : String(exp.createdAt ?? ""),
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
        }

    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch expenses" };
    }
};

const getSingleExpense = async (id: string) => {
    try {
        if (!id || id.length !== 24) {
            return {
                success: false,
                message: "Invalid expense id"
            };
        }

        const user = await getSessionUser();
        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const expense = await dbConnect(collections.EXPENSES).findOne({
            _id: new ObjectId(id),
            userId: user._id.toString()
        });

        if (!expense) {
            return {
                success: false,
                message: "Expense not found"
            };
        }

        const plainExpense = {
            ...expense,
            _id: expense._id.toString(),
            expenseDate: expense.expenseDate instanceof Date ? expense.expenseDate.toISOString() : String(expense.expenseDate),
            createdAt: expense.createdAt instanceof Date ? expense.createdAt.toISOString() : String(expense.createdAt ?? ""),
        };

        return { success: true, data: plainExpense };
    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch expense" };
    }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const createExpense = async (payload: any) => {
    try {
        const user = await getSessionUser();
        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const { title, amount, category, note, expenseDate } = payload;

        if (!title || amount === undefined || !category || !expenseDate) {
            return {
                success: false,
                message: "Missing required fields"
            };
        }

        const newExpense = {
            userId: user._id.toString(),
            title,
            amount: parseFloat(amount),
            category,
            note: note || "",
            expenseDate: new Date(expenseDate),
            createdAt: new Date()
        };

        const result = await dbConnect(collections.EXPENSES).insertOne(newExpense);

        return {
            success: true,
            message: "Expense created",
            data: { ...newExpense, _id: result.insertedId.toString() }
        };
    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to create expense" };
    }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const updateExpense = async (id: string, payload: any) => {
    try {
        if (!id || id.length !== 24) {
            return {
                success: false,
                message: "Invalid expense id"
            };
        }

        const user = await getSessionUser();
        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            };
        }

        const { title, amount, category, note, expenseDate } = payload;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const updateData: any = {};

        if (title) updateData.title = title;
        if (amount !== undefined) updateData.amount = parseFloat(amount);
        if (category) updateData.category = category;
        if (note !== undefined) updateData.note = note;
        if (expenseDate) updateData.expenseDate = new Date(expenseDate);

        const result = await dbConnect(collections.EXPENSES).updateOne(
            {
                _id: new ObjectId(id),
                userId: user._id.toString()
            },
            {
                $set: updateData
            }
        );

        if (result.matchedCount === 0) {
            return {
                success: false,
                message: "Expense not found or unauthorized"
            };
        }

        return {
            success: true,
            message: "Expense updated"
        };
    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to update expense" };
    }
};

const deleteExpense = async (id: string) => {
    try {
        if (!id || id.length !== 24) {
            return {
                success: false,
                message: "Invalid expense id"
            };
        }

        const user = await getSessionUser();
        if (!user) {
            return {
                success: false,
                message: "Unauthorized"
            }
        }

        const result = await dbConnect(collections.EXPENSES).deleteOne({
            _id: new ObjectId(id),
            userId: user._id.toString()
        });

        if (result.deletedCount === 0) {
            return { 
                success: false, 
                message: "Expense not found or unauthorized" 
            };
        }

        return { 
            success: true, 
            message: "Expense deleted" 
        };
    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to delete expense" };
    }
};

export {
    getExpenses,
    getSingleExpense,
    createExpense,
    updateExpense,
    deleteExpense
};
