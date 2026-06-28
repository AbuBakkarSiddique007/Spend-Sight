
import RegisterForm from "@/components/Auth/RegisterForm";

export default function RegisterPage() {
    return (
        <div className="flex min-h-[calc(100vh-8rem)] flex-col w-full bg-[#0a0a0a] text-white">
            <main className="grow flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
                <RegisterForm />
            </main>
        </div>
    );
}
