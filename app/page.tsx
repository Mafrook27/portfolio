import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Lab from "@/components/Lab";
import StickyProcess from "@/components/StickyProcess";
import HorizontalExperiments from "@/components/HorizontalExperiments";
import Chronicle from "@/components/Chronicle";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background relative z-10">
        <Hero />
        <Gallery />
        <StickyProcess />
        <HorizontalExperiments />
        <Lab />
        <Chronicle />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
