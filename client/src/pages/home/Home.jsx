import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import WhyChooseUs from "../../features/home/WhyChooseUs";
import Hero from "../../features/home/Hero";
import Features from "../../features/home/Features";
import Statistics from "../../features/home/Statistics";
import HowItWorks from "../../features/home/HowItWorks";
import FAQ from "../../features/home/FAQ";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Features />

      <Statistics />

      <HowItWorks />

      <WhyChooseUs />

      <FAQ />

      <Footer />
    </>
  );
}

export default Home;