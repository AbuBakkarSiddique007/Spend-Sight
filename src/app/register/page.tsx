import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import RegisterForm from "@/components/Auth/RegisterForm";

export default function RegisterPage() {
    return (
        <div className="flex min-h-screen flex-col w-full bg-[#0a0a0a] text-white">
            <Navbar />
            <main className="grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <RegisterForm />
            </main>
            <Footer />
        </div>
    );
}
