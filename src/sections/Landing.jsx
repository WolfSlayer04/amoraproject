import React from "react";
import HeroSection from "./HeroSection";
import Nosotros from "./Nosotros";
import Contacto from "./Contacto";
import Footer from "../components/Footer";

const Landing = () => (
  <div className="landing-container fade-in">
    <HeroSection />
    <Nosotros />
    <Contacto />
    <Footer />
  </div>
);

export default Landing;
