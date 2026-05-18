import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Vision from "@/components/Vision";
import Approach from "@/components/Approach";
import Ecosystem from "@/components/Ecosystem";
import Pillars from "@/components/Pillars";
import Prototype from "@/components/Prototype";
import Services from "@/components/Services";
import Hypothesis from "@/components/Hypothesis";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Problem />
      <Vision />
      <Approach />
      <Ecosystem />
      <Pillars />
      <Prototype />
      <Services />
      <Hypothesis />
      <Contact />
      <Footer />
    </main>
  );
}
