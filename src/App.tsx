import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import About from "./components/About";
import Services from "./components/Services";
import QuoteForm from "./components/QuoteForm";
import Partners from "./components/Partners";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactSection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main>
      <Hero />
      <Highlights />
      <About />
      <Services />
      <QuoteForm />
      <Partners />
      <Testimonials />
      <ContactSection />
      <CTA />
      <Footer />
    </main>
  );
}
