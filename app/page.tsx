import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatBand from "@/components/StatBand";
import PullQuote from "@/components/PullQuote";
import Trades from "@/components/Trades";
import Story from "@/components/Story";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Schema from "@/components/Schema";

export default function Page() {
  return (
    <main className="relative min-h-[100dvh] bg-[var(--canvas)] text-[var(--ink)]">
      <Schema />
      <Header />
      <Hero />
      <PullQuote />
      <StatBand />
      <Trades />
      <Story />
      <Process />
      <Reviews />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
