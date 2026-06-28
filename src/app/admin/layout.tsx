import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-57px)] bg-[#0a0a0a]">

            <AdminSidebar />

            <div className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto">
                <div className="max-w-6xl">
                    {children}
                </div>
            </div>
        </div>
    );
}
