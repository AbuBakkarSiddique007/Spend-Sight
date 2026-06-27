import Link from "next/link";

const Navbar = () => {
    return (
        <div className="flex items-center justify-between px-6 py-4 bg-[#141414] border-b border-[#2a2a2a] sticky top-0 z-50">
            <div className="flex items-center">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    <span className="text-white">Spend</span><span className="text-[#4b93ff]">Sight</span>
                </Link>
            </div>

            <div className="flex items-center gap-3">
                <Link
                    href="/login"
                    className="px-4 py-2 text-sm font-medium text-white bg-transparent border border-[#3f3f46] rounded-lg hover:bg-[#27272a] transition-colors"
                >
                    Log in
                </Link>
                <Link
                    href="/register"
                    className="px-4 py-2 text-sm font-medium text-white bg-transparent border border-[#3f3f46] rounded-lg hover:bg-[#27272a] transition-colors"
                >
                    Get started
                </Link>
            </div>
        </div>
    );
};

export default Navbar;