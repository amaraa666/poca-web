import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PizzaPicker } from "@/components/PizzaPicker";
import { SignatureSlices } from "@/components/SignatureSlices";
import { VisitLab } from "@/components/VisitLab";

export default function Home() {
  return (
    <>
      <div className="relative">
        <Navbar />
        <Hero />
      </div>
      <SignatureSlices />
      <PizzaPicker />
      <VisitLab />
      <Footer />
    </>
  );
}
