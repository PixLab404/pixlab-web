import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Portfolio } from "@/components/sections/portfolio";
import { Technologies } from "@/components/sections/technologies";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="bg-ink">
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Technologies />
      <Contact />
      <Footer />
    </main>
  );
}
