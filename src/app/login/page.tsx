import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import LoginForm from "@/components/Auth/LoginForm";

export default function LoginPage() {
    return (
        <div className="flex min-h-screen flex-col w-full bg-[#0a0a0a] text-white">
            <Navbar />
            <main className="grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <LoginForm />
            </main>
            <Footer />
        </div>
    );
}
