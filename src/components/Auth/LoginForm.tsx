"use client";

import Link from "next/link";
import { FaGoogle } from "react-icons/fa";
import { useState } from "react";
import Swal from "sweetalert2";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleLoginForm = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Login form submitted");

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const form = e.target as any;

        const email = form.email.value;
        const password = form.password.value;

        const payload = {
            email,
            password,
        };

        setIsLoading(true);
        try {
            const res = await signIn("credentials", {
                ...payload,
                redirect: false,
            });

            if (res?.error) {
                Swal.fire({
                    title: "Error!",
                    text: "Invalid email or password",
                    icon: "error",
                    confirmButtonColor: "#4b93ff",
                    background: "#141414",
                    color: "#fff"
                });
            } else if (res?.ok) {
                router.push("/");
                router.refresh();
            }

        } catch (error: unknown) {
            console.error(error);
            
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md space-y-6 bg-[#141414] p-6 sm:p-8 rounded-2xl border border-[#2a2a2a] shadow-xl">
            <div className="text-center">
                <h2 className="mt-6 text-3xl font-bold tracking-tight text-white">Welcome back</h2>
                <p className="mt-2 text-sm text-[#a1a1aa]">
                    Please sign in to your account
                </p>
            </div>

            <form className="mt-8 space-y-6" onSubmit={handleLoginForm}>
                <div className="space-y-4">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-300">Email address</label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required

                            className="mt-1 block w-full appearance-none rounded-lg border border-[#3f3f46] bg-[#0a0a0a] px-3 py-2 text-white placeholder-gray-500 focus:border-[#4b93ff] focus:outline-none focus:ring-1 focus:ring-[#4b93ff] sm:text-sm transition-colors"
                            placeholder="Enter your email." />
                    </div>

                    <div>
                        <label 
                        htmlFor="password" 
                        className="block text-sm font-medium text-gray-300">Password</label>

                        <input 
                        id="password" 
                        name="password" 
                        type="password" 
                        autoComplete="current-password" 
                        required
                            className="mt-1 block w-full appearance-none rounded-lg border border-[#3f3f46] bg-[#0a0a0a] px-3 py-2 text-white placeholder-gray-500 focus:border-[#4b93ff] focus:outline-none focus:ring-1 focus:ring-[#4b93ff] sm:text-sm transition-colors"
                            placeholder="Enter your password." />
                    </div>
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex w-full justify-center rounded-lg border border-transparent bg-[#4b93ff] py-2.5 px-4 text-sm font-bold text-white shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-[#4b93ff] focus:ring-offset-2 focus:ring-offset-[#141414] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        {isLoading ? "Signing in..." : "Sign in"}
                    </button>
                </div>
            </form>

            <div className="mt-6">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-[#3f3f46]"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="bg-[#141414] px-2 text-[#a1a1aa]">Or continue with</span>
                    </div>
                </div>

                <div className="mt-6 flex gap-3">
                    <button
                        type="button"
                        onClick={() => signIn("google", { callbackUrl: "/" })}
                        className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#3f3f46] bg-transparent py-2.5 px-4 text-sm font-medium text-gray-300 shadow-sm hover:bg-[#27272a] transition-colors"
                    >
                        <FaGoogle className="h-5 w-5" />
                        Google
                    </button>
                </div>
            </div>

            <p className="mt-8 text-center text-sm text-[#a1a1aa]">
                Don&rsquo;t have an account?{' '}
                <Link href="/register" className="font-semibold text-[#4b93ff] hover:text-blue-400">
                    Sign up
                </Link>
            </p>
        </div>
    );
}
