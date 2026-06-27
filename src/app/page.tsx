import Banner from "@/components/Home/Banner";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col w-full">
      <Navbar />
      <main className="grow">
        <Banner />
      </main>
      <Footer />
    </div>
  );
}
