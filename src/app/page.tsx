import Navbar from "@/components/navbar";
import HomePage from "@/sections/home";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col gap-2 p-4 bg-[#ede6d6]">
      <Navbar />
      <HomePage />
    </main>
  );
}