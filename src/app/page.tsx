import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Ourwork from "@/components/Ourwork";
import Services from "@/components/Services";
import Teamdata from "@/components/Teamdata";
import Trustedby from "@/components/Trustedby";

export default function Home() {
  return (
    <>
      <Hero />;
      <Trustedby />
      <Services />
      <Ourwork />
      <Teamdata />
      <Contact />
      <Footer />
    </>
  );
}
