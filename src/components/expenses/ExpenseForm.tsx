"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";
import { createExpense, updateExpense } from "@/action/server/Expenses";
import { FiArrowLeft } from "react-icons/fi";

interface ExpenseFormProps {
    initialData?: {
        _id?: string;
        title: string;
        amount: number;
        category: string;
        note?: string;
        expenseDate: string;
    };
    isEdit?: boolean;
}

const CATEGORIES = ["Food", "Transport", "Health", "Education", "Shopping", "Entertainment", "Utilities", "Other"];

export default function ExpenseForm({ initialData, isEdit = false }: ExpenseFormProps) {

    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const formatDateForInput = (dateString: string) => {
        if (!dateString) return "";

        const d = new Date(dateString);
        return isNaN(d.getTime()) ? "" : d.toISOString().split('T')[0];
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const form = e.target as any;

        const payload = {
            title: form.expenseTitle.value,
            amount: form.amount.value,
            category: form.category.value,
            expenseDate: form.expenseDate.value,
            note: form.note.value
        };

        try {
            const data = isEdit
                ? await updateExpense(initialData?._id as string, payload)
                : await createExpense(payload);

            if (data.success) {
                await Swal.fire({
                    title: isEdit ? "Updated!" : "Added!",
                    text: isEdit ? "Expense updated successfully." : "Expense added successfully.",
                    icon: "success",
                    confirmButtonColor: "#4b93ff",
                    background: "#141414",
                    color: "#fff",
                    timer: 1800,
                    showConfirmButton: false,
                });
                router.push("/expenses");
                router.refresh();
            } else {
                Swal.fire({
                    title: "Error",
                    text: data.message || "Failed to save expense.",
                    icon: "error",
                    confirmButtonColor: "#4b93ff",
                    background: "#141414",
                    color: "#fff",
                });
            }
        } catch (error) {
            console.error(error);
            Swal.fire({
                title: "Error",
                text: "Something went wrong. Please try again.",
                icon: "error",
                confirmButtonColor: "#4b93ff",
                background: "#141414",
                color: "#fff",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-8rem)] bg-[#0a0a0a] py-10 px-4">
            <div className="max-w-xl mx-auto">

                <div className="mb-8">
                    <Link
                        href="/expenses"
                        className="inline-flex items-center gap-1.5 text-sm text-[#a1a1aa] hover:text-white transition-colors mb-5"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Back to Expenses
                    </Link>

                    <h1 className="text-2xl font-bold text-white tracking-tight">
                        {isEdit ? "Edit Expense" : "Add New Expense"}
                    </h1>
                    <p className="text-[#a1a1aa] text-sm mt-1">
                        {isEdit ? "Update your expense details below." : "Fill in the details to record a new expense."}
                    </p>
                </div>


                <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl">
                    <form
                        onSubmit={handleSubmit}
                        className="p-6 space-y-5">

                        <div>
                            <label htmlFor="expenseTitle" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">
                                Title <span className="text-red-400">*</span>
                            </label>
                            <input
                                id="expenseTitle"
                                name="expenseTitle"
                                type="text"
                                required
                                defaultValue={initialData?.title || ""}
                                placeholder="E.g., Grocery run"
                                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2.5 placeholder-[#3f3f46] focus:border-[#4b93ff] focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="amount" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">
                                    Amount ($) <span className="text-red-400">*</span>
                                </label>
                                <input
                                    id="amount"
                                    name="amount"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    required
                                    defaultValue={initialData?.amount || ""}
                                    placeholder="0.00"
                                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2.5 placeholder-[#3f3f46] focus:border-[#4b93ff] focus:outline-none transition-colors"
                                />
                            </div>
                            <div>
                                <label htmlFor="category" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">
                                    Category <span className="text-red-400">*</span>
                                </label>
                                <select
                                    id="category"
                                    name="category"
                                    required
                                    defaultValue={initialData?.category || "Food"}
                                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2.5 focus:border-[#4b93ff] focus:outline-none transition-colors"
                                >
                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="expenseDate" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">
                                Date <span className="text-red-400">*</span>
                            </label>
                            <input
                                id="expenseDate" 
                                name="expenseDate" 
                                type="date" 
                                required
                                defaultValue={initialData?.expenseDate ? formatDateForInput(initialData.expenseDate) : new Date().toISOString().split('T')[0]}
                                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2.5 focus:border-[#4b93ff] focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label htmlFor="note" className="block text-sm font-medium text-[#a1a1aa] mb-1.5">
                                Note <span className="text-[#3f3f46] font-normal text-xs">(optional)</span>
                            </label>
                            <textarea
                                id="note"
                                name="note"
                                rows={3}
                                defaultValue={initialData?.note || ""}
                                placeholder="Any additional details..."
                                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2.5 placeholder-[#3f3f46] focus:border-[#4b93ff] focus:outline-none transition-colors resize-none"
                            />
                        </div>


                        <div className="border-t border-[#2a2a2a]" />


                        <div className="flex gap-3">
                            <Link
                                href="/expenses"
                                className="flex-1 text-center py-2.5 px-4 bg-[#0a0a0a] border border-[#2a2a2a] text-[#a1a1aa] hover:text-white hover:border-[#3f3f46] text-sm font-medium rounded-lg transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex-1 py-2.5 px-4 bg-[#4b93ff] hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? "Saving..." : isEdit ? "Update Expense" : "Add Expense"}
                            </button>
                        </div>

                    </form>
                </div>

            </div>
        </div>
    );
}
