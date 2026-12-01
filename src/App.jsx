import React from "react";
import { Route, Routes } from "react-router-dom";
import Service from "./Components/Service";
import HowItWorks from "./Components/HowItWorks";
import Footer from "./Components/Footer";
import Contact from "./Components/Contact";
import MyNavbar from "./Components/MyNavbar";
import Home from "./Components/Home";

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
