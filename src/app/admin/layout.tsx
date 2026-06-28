import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-[calc(100vh-69px)] bg-[#0a0a0a]">

            <div className="shrink-0">
                <AdminSidebar />
            </div>


            <div className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-6xl">
                    {children}
                </div>
            </div>
        </div>
    );
}
