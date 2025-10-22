import React from "react";
import Hero from "../Components/Hero/Hero";
import Features from "../Components/Features/Features";
import LoadingScreen from "../Components/Loading/Loading";
import Pricing from "../Components/Pricing/Pricing";
import Testimonials from "../Components/Testimonials/Testimonials";
import Blog from "../Components/Blog/Blog";
import Contact from "../Components/Contact/Contact";
import Footer from "../Components/Footer/Footer";

const Home = () => {
  return (
    <>
      <LoadingScreen />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
