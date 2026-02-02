import Navbar from "../components/layout/Navbar/Navbar";
import Footer from "../components/layout/Footer/Footer";

import Hero from "../components/sections/Hero/Hero";
import WhyChoose from "../components/sections/WhyChoose/WhyChoose";
import HowItWorks from "../components/sections/HowItWorks/HowItWorks";
import LoanCalculator from "../components/sections/LoanCalculator/LoanCalculator";
import Testimonials from "../components/sections/Testimonials/Testimonials";
import FAQs from "../components/sections/FAQs/FAQs";
import Contact from "../components/sections/Contact/Contact";


const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyChoose />
      <HowItWorks />
      <LoanCalculator />
      <Testimonials />
      <FAQs />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;