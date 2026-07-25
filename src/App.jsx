import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import TrustStrip from "./components/TrustStrip.jsx";
import Pillars from "./components/Pillars.jsx";
import AcademicPathway from "./components/AcademicPathway.jsx";
import Awards from "./components/Awards.jsx";
import Activities from "./components/Activities.jsx";
import TestimonialNewsletter from "./components/TestimonialNewsletter.jsx";
import AdmissionsCTA from "./components/AdmissionsCTA.jsx";
import Footer from "./components/Footer.jsx";
import FloatingContact from "./components/FloatingContact.jsx";
 
export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Pillars />
        <AcademicPathway />
        <Awards />
        <Activities />
        <TestimonialNewsletter />
        <AdmissionsCTA />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
 