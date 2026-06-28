"use client";

import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { deleteExpense } from "@/action/server/Expenses";
import { FiTrash2 } from "react-icons/fi";

export default function DeleteExpenseButton({ id }: { id: string }) {
    const router = useRouter();

    const handleDelete = async () => {
        const result = await Swal.fire({
            title: "Delete Expense?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#27272a",
            confirmButtonText: "Delete",
            cancelButtonText: "Cancel",
            background: "#141414",
            color: "#fff",
        });

        if (result.isConfirmed) {
            const data = await deleteExpense(id);
            if (data.success) {
                await Swal.fire({
                    title: "Deleted!",
                    text: "Expense removed successfully.",
                    icon: "success",
                    background: "#141414",
                    color: "#fff",
                    timer: 1500,
                    showConfirmButton: false,
                });
                router.refresh();
            } else {
                Swal.fire({
                    title: "Error!",
                    text: data.message,
                    icon: "error",
                    background: "#141414",
                    color: "#fff",
                });
            }
        }
    };

    return (
        <button
            onClick={handleDelete}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 rounded-lg text-xs transition-colors"
        >
            <FiTrash2 className="w-3 h-3" />
            Delete
        </button>
    );
}
