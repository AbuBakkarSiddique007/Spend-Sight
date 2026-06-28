"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

const Banner = () => {
    const { data: session } = useSession();

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a] text-white py-16 sm:py-20 px-4 font-sans flex flex-col items-center justify-center overflow-hidden relative">

            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4b93ff]/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative mb-6 sm:mb-8 rounded-full bg-[#0a2342] border border-[#1e3a5f] px-4 py-1.5">
                <span className="text-sm font-medium text-[#4b93ff]">Personal finance, simplified</span>
            </div>

            <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-bold text-center tracking-tight leading-[1.1] mb-5 sm:mb-6 max-w-3xl">
                Track every expense.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4b93ff] to-[#a78bfa]">
                    Understand your spending.
                </span>
            </h1>

            <p className="relative text-base sm:text-lg text-[#a1a1aa] text-center max-w-xl sm:max-w-2xl mb-8 sm:mb-10">
                A lightweight dashboard to log, categorize, and visualize
                <br className="hidden sm:block" />
                where your money goes — no subscription required.
            </p>

            <div className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 mb-16 sm:mb-20 items-center justify-center w-full sm:w-auto px-4 sm:px-0">
                {session ? (
                    <Link
                        href="/dashboard"
                        className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#4b93ff] border border-transparent text-white font-semibold hover:bg-blue-600 transition-all text-center shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
                    >
                        Go to Dashboard
                    </Link>
                ) : (
                    <>
                        <Link
                            href="/register"
                            className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#4b93ff] border border-transparent text-white font-semibold hover:bg-blue-600 transition-all text-center shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
                        >
                            Create free account
                        </Link>
                        <Link
                            href="/login"
                            className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-transparent border border-[#27272a] text-white font-semibold hover:bg-[#18181b] transition-colors text-center"
                        >
                            Log in
                        </Link>
                    </>
                )}
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full max-w-5xl">

                <div className="bg-[#18181b] border border-[#27272a] rounded-2xl p-5 sm:p-6 hover:border-[#3f3f46] transition-colors text-left flex flex-col items-start">
                    <div className="bg-[#0a2342] w-10 h-10 rounded-lg flex items-center justify-center mb-4 sm:mb-5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#4b93ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2">Log expenses fast</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                        Add any expense in seconds with categories and notes
                    </p>
                </div>

                <div className="bg-[#18181b] border border-[#27272a] rounded-2xl p-5 sm:p-6 hover:border-[#3f3f46] transition-colors text-left flex flex-col items-start">
                    <div className="bg-[#0a2342] w-10 h-10 rounded-lg flex items-center justify-center mb-4 sm:mb-5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#4b93ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                        </svg>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2">Visual analytics</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                        Charts that show monthly trends and category breakdowns
                    </p>
                </div>

                <div className="bg-[#18181b] border border-[#27272a] rounded-2xl p-5 sm:p-6 hover:border-[#3f3f46] transition-colors text-left flex flex-col items-start sm:col-span-2 lg:col-span-1">
                    <div className="bg-[#0a2342] w-10 h-10 rounded-lg flex items-center justify-center mb-4 sm:mb-5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#4b93ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2">Secure by default</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                        Your data is private. Role-based access for teams too.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Banner;