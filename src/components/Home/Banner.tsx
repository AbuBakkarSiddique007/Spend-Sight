"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const Banner = () => {
    const { data: session } = useSession();

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a] text-white py-20 px-4 font-sans flex flex-col items-center justify-center">

            <div className="mb-8 rounded-full bg-[#0a2342] border border-[#1e3a5f] px-4 py-1.5">
                <span className="text-sm font-medium text-[#4b93ff]">Personal finance, simplified</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-center tracking-tight leading-[1.1] mb-6">
                Track every expense.<br />
                Understand your spending.
            </h1>

            <p className="text-lg text-[#a1a1aa] text-center max-w-2xl mb-10">
                A lightweight dashboard to log, categorize, and visualize<br className="hidden md:block" />
                where your money goes - no subscription required.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-20 items-center justify-center">
                {session ? (
                    <>
                        <div className="px-6 py-3 rounded-lg bg-[#18181b] border border-[#27272a] text-white font-medium">
                            Welcome back, <span className="font-bold text-[#4b93ff]">{session.user?.name || session.user?.email}</span>!
                        </div>
                        <button
                            onClick={() => signOut()}
                            className="px-6 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 font-semibold hover:bg-red-500/20 transition-colors text-center"
                        >
                            Log out
                        </button>
                    </>
                ) : (
                    <>
                        <Link href="/register" className="px-6 py-3 rounded-lg bg-[#4b93ff] border border-transparent text-white font-semibold hover:bg-blue-600 transition-colors text-center">
                            Create free account
                        </Link>
                        <Link href="/login" className="px-6 py-3 rounded-lg bg-transparent border border-[#27272a] text-white font-semibold hover:bg-[#18181b] transition-colors text-center">
                            Log in
                        </Link>
                    </>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">

                <div className="bg-[#18181b] border border-[#27272a] rounded-2xl p-6 hover:border-[#3f3f46] transition-colors text-left flex flex-col items-start">
                    <div className="bg-[#0a2342] w-10 h-10 rounded-lg flex items-center justify-center mb-5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#4b93ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Log expenses fast</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                        Add any expense in seconds with categories and notes
                    </p>
                </div>

                <div className="bg-[#18181b] border border-[#27272a] rounded-2xl p-6 hover:border-[#3f3f46] transition-colors text-left flex flex-col items-start">
                    <div className="bg-[#0a2342] w-10 h-10 rounded-lg flex items-center justify-center mb-5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#4b93ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Visual analytics</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                        Charts that show monthly trends and category breakdowns
                    </p>
                </div>

                <div className="bg-[#18181b] border border-[#27272a] rounded-2xl p-6 hover:border-[#3f3f46] transition-colors text-left flex flex-col items-start">
                    <div className="bg-[#0a2342] w-10 h-10 rounded-lg flex items-center justify-center mb-5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#4b93ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">Secure by default</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                        Your data is private. Role-based access for teams too.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Banner;