import { redirect } from "next/navigation";
import { requireAdmin, getAllUsers } from "@/action/server/Admin";

export default async function AdminUsersPage() {
    const isAdmin = await requireAdmin();
    if (!isAdmin) redirect("/dashboard");

    const usersRes = await getAllUsers();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const users = usersRes.success && usersRes.data ? (usersRes.data as any[]) : [];

    return (
        <div className="space-y-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-white">Platform Users</h1>
                <p className="text-[#a1a1aa] text-sm mt-1">
                    Manage and view all registered users.
                </p>
            </div>

            <div className="bg-[#141414] border border-[#2a2a2a] rounded-xl overflow-hidden">
                {users.length === 0 ? (
                    <div className="py-16 text-center text-[#a1a1aa] text-sm">
                        No users found.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-[#2a2a2a]">
                                    <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">User</th>
                                    <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Email</th>
                                    <th className="text-left text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Role</th>
                                    <th className="text-right text-xs font-medium text-[#a1a1aa] uppercase tracking-wider px-5 py-3.5">Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#2a2a2a]">
                                {users.map((user) => (
                                    <tr key={user._id} className="hover:bg-[#18181b] transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="text-sm font-medium text-white">{user.name || "N/A"}</div>
                                        </td>
                                        <td className="px-5 py-4 text-sm text-[#a1a1aa]">
                                            {user.email}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                                                user.role === 'admin' 
                                                ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' 
                                                : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                            }`}>
                                                {user.role || 'user'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-sm text-[#a1a1aa] text-right whitespace-nowrap">
                                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
