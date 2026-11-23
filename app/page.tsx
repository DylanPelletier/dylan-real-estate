import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Commission from "../components/Commission";
import About from "../components/About";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Commission />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
