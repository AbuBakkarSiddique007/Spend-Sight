import Link from "next/link";

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a] text-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    <div className="sm:col-span-2 lg:col-span-1">
                        <p className="text-xl font-bold tracking-tight mb-2">
                            <span className="text-white">Spend</span><span className="text-[#4b93ff]">Sight</span>
                        </p>
                        <p className="text-[#a1a1aa] text-sm leading-relaxed">
                            Track your expenses, simplify your life.<br />
                            Built for a better financial future.
                        </p>
                    </div>

                    <nav>
                        <h6 className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-3">Features</h6>
                        <ul className="space-y-2">
                            <li><Link href="/dashboard" className="text-sm text-white hover:text-[#4b93ff] transition-colors">Dashboard</Link></li>
                            <li><Link href="/expenses" className="text-sm text-white hover:text-[#4b93ff] transition-colors">Expense Tracking</Link></li>
                            <li><Link href="/dashboard" className="text-sm text-white hover:text-[#4b93ff] transition-colors">Analytics</Link></li>
                        </ul>
                    </nav>

                    <nav>
                        <h6 className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-3">Company</h6>
                        <ul className="space-y-2">
                            <li><span className="text-sm text-white cursor-default">About us</span></li>
                            <li><span className="text-sm text-white cursor-default">Contact</span></li>
                        </ul>
                    </nav>

                    <nav>
                        <h6 className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-3">Legal</h6>
                        <ul className="space-y-2">
                            <li><span className="text-sm text-white cursor-default">Terms of use</span></li>
                            <li><span className="text-sm text-white cursor-default">Privacy policy</span></li>
                        </ul>
                    </nav>

                </div>

                <div className="mt-10 pt-6 border-t border-[#2a2a2a] flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-xs text-[#71717a]">© {year} SpendSight. All rights reserved.</p>
                    <p className="text-xs text-[#71717a]">Built by {''}
                        <a href="https://github.com/AbuBakkarSiddique007" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
                            Abu Bakkar Siddique
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;