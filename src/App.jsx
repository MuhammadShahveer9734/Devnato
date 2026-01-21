import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";

// pages
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Services from "./Pages/Services/Services";
import CaseStudies from "./Pages/Case-Studies/CaseStudies";
import CareersBlog from "./Pages/Careers-Blog/CareersBlog";
import Details from "./Pages/Details/Details";
import Faqs from "./Pages/FAQ'S/Faqs";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="careers-blog" element={<CareersBlog />} />
        <Route path="details" element={<Details />} />
        <Route path="faqs" element={<Faqs />} />
      </Routes>
    </>
  );
};

export default App;
