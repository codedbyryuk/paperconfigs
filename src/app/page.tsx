import Navbar from "@/components/navbar";
import About from "@/sections/about";
import Footer from "@/sections/footer";
import HomePage from "@/sections/home";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col gap-8 p-4 bg-[#ede6d6]">
      <Navbar />
      <About/>
      <HomePage />
      <Footer/>
    </main>
  );
}