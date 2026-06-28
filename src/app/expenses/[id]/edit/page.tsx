"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ExpenseForm from "@/components/expenses/ExpenseForm";
import { getSingleExpense } from "@/action/server/Expenses";

export default function EditExpensePage() {
    const params = useParams();
    const router = useRouter();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [expense, setExpense] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExpense = async () => {
            try {
                // Next.js 15 requires awaiting params
                const resolvedParams = await params;
                const data = await getSingleExpense(resolvedParams.id as string);
                if (data.success) {
                    setExpense(data.data);
                } else {
                    router.push("/expenses");
                }
            } catch (error) {
                console.error(error);
                router.push("/expenses");
            } finally {
                setLoading(false);
            }
        };
        fetchExpense();
    }, [params, router]);

    if (loading) {
        return <div className="p-12 text-center text-white">Loading expense...</div>;
    }

    if (!expense) {
        return <div className="p-12 text-center text-red-500">Expense not found</div>;
    }

    return (
        <div className="p-6 md:p-12 max-w-5xl mx-auto">
            <ExpenseForm initialData={expense} isEdit={true} />
        </div>
    );
}
