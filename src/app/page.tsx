import AuroraBackground from "@/components/AuroraBackground";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Playground from "@/components/Playground";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <main className="relative">
      <AuroraBackground />
      <Nav />
      <Hero />
      <Features />
      <Stats />
      <Playground />
      <Footer />
    </main>
  );
}
