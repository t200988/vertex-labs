import { useEffect } from "react";

import Navbar from "../../components/auth/Layout/Navbar";
import Hero from "../../components/auth/Landing/Hero";
import States from "../../components/auth/Landing/States";
import Cards from "../../components/auth/Landing/Cards";
import Courses from "../../components/auth/Landing/Courses";
import CareerPath from "../../components/auth/Landing/CareerPath";
import Teachers from "../../components/auth/Landing/Teachers";
import Exprience from "../../components/auth/Landing/Exprience";
import Grid from "../../components/auth/Landing/Grid";
import Footer from "../../components/auth/Layout/Footer";

const HomePage = () => {
  useEffect(() => {
    const handleMouseMove = (event) => {
      document.documentElement.style.setProperty(
        "--mouse-x",
        `${event.clientX}px`,
      );

      document.documentElement.style.setProperty(
        "--mouse-y",
        `${event.clientY}px`,
      );
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="home-ambient min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <States />
      <Cards />
      <Courses />
      <CareerPath />
      <Teachers />
      <Exprience />
      <Grid />
      <Footer />
    </main>
  );
};

export default HomePage;
