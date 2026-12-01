import React from "react";
import Cleaning from "./../assets/cleaning.jpeg";
import Plumbing from "./../assets/plumbing.jpeg";
import Eletrician from "./../assets/eletrician.jpeg";
import Haircut from "./../assets/haircut.jpeg";
import HowItWorks from "./HowItWorks";
import Contact from "./Contact";

const Home = () => {
  return (
    <div>
      <section className="hero bg-warning-subtle text-black text-center py-5 mb-5">
        <div className="container">
          <h1 className="display-4">Home Services at your doorstep</h1>
          <p className="lead">
            Book professional services like cleaning, plumbing, and more with
            ease.
          </p>
        </div>
      </section>
      <section className="services py-2">
        <div className="container text-center">
          <h2 className="mb-4">What are you looking For?</h2>
          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="card">
                <img
                  src={Cleaning}
                  className="card-img-top"
                  alt="Home Cleaning"
                />
                <div className="card-body">
                  <h5 className="card-title">Home Cleaning</h5>
                  <p className="card-text">
                    "🧽Every Time! Our professional team provides thorough,
                    reliable cleaning services tailored to your home. Relax
                    while we do the work! Call now for a free quote!"
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card">
                <img src={Plumbing} className="card-img-top" alt="Plumbing" />
                <div className="card-body">
                  <h5 className="card-title">Plumbing</h5>
                  <p className="card-text">
                    "🚰From leaky faucets to full system repairs, our expert
                    plumbers are here to provide quick service. Quality work,
                    fair pricing, and customer satisfaction guaranteed."
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card">
                <img
                  src={Eletrician}
                  className="card-img-top"
                  alt="Electrician"
                />
                <div className="card-body">
                  <h5 className="card-title">Electrician</h5>
                  <p className="card-text">
                    "⚡ Need an Electrician You Can Trust? From rewiring to
                    emergency repairs, we handle it all with precision and care.
                    Fast, reliable, and licensed service you can count on. Call
                    us today for a free estimate!"
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card">
                <img
                  src={Haircut}
                  className="card-img-top"
                  alt="Haircut"
                  height={150}
                />
                <div className="card-body">
                  <h5 className="card-title">Haircut for men</h5>
                  <p className="card-text">
                    "✨ Time for a Change? ✂️ Come in for the freshest cut in
                    town. Whether you’re looking for a trim, a new style, or a
                    full makeover, we’ve got you covered. Book your appointment
                    now!"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="hero bg-secondary-subtle text-black text-center py-5 mb-5">
        <div className="container">
          <h1 className="display-4">Your Trusted Home Service Partner</h1>
          <p className="lead">
            Book professional services like cleaning, plumbing, and more with
            ease.
          </p>
        </div>
      </section>
      <HowItWorks />
      <Contact />
    </div>
  );
};

export default Home;
