const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-[#0a0a0a] text-white p-10 border-t border-[#2a2a2a]">
            <aside>
                <p className="text-2xl font-bold tracking-tight mb-2">
                    <span className="text-white">Spend</span><span className="text-[#4b93ff]">Sight</span>
                </p>
                <p className="text-[#a1a1aa] text-sm">
                    Track your expenses, simplify your life.
                    <br />
                    Built for a better financial future.
                </p>
            </aside>
            <nav>
                <h6 className="footer-title text-[#a1a1aa] opacity-100 uppercase tracking-widest font-semibold mb-2">Features</h6>
                <a className="link link-hover text-white hover:text-[#4b93ff] transition-colors" href="/dashboard">Dashboard</a>
                <a className="link link-hover text-white hover:text-[#4b93ff] transition-colors" href="/expenses">Expense Tracking</a>
                <a className="link link-hover text-white hover:text-[#4b93ff] transition-colors" href="/dashboard">Analytics</a>
            </nav>
            <nav>
                <h6 className="footer-title text-[#a1a1aa] opacity-100 uppercase tracking-widest font-semibold mb-2">Company</h6>
                <a className="link link-hover text-white hover:text-[#4b93ff] transition-colors">About us</a>
                <a className="link link-hover text-white hover:text-[#4b93ff] transition-colors">Contact</a>
            </nav>
            <nav>
                <h6 className="footer-title text-[#a1a1aa] opacity-100 uppercase tracking-widest font-semibold mb-2">Legal</h6>
                <a className="link link-hover text-white hover:text-[#4b93ff] transition-colors">Terms of use</a>
                <a className="link link-hover text-white hover:text-[#4b93ff] transition-colors">Privacy policy</a>
            </nav>
        </footer>
    );
};

export default Footer;