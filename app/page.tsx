import About from "@/components/About";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Services from "@/components/Services";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col gap-32 items-center">
      <Hero />
      <div className="flex flex-col gap-32 container">
        <About />
        <Services />
        <Menu />
      </div>
    </main>
  );
}
