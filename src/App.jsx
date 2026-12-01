import React from "react";
import { Route, Routes } from "react-router-dom";
import Service from "./components/Service";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import MyNavbar from "./components/MyNavbar";
import Home from "./components/Home";
import HowItWorks from "./components/HowItWorks";

const App = () => {
  return (
    <div>
      <MyNavbar />
      <div className="container my-5 mt-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service" element={<Service />} />
          <Route path="/beauty" element={<HowItWorks />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
