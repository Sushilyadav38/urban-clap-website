import React from "react";
import Cleaning from "../assets/cleaning.jpeg";
import Plumbing from "../assets/plumbing.jpeg";
import Eletrician from "../assets/eletrician.jpeg";
import Haircut from "../assets/haircut.jpeg";
import HowItWorks from "./HowItWorks";
import Contact from "./Contact";

const Home = () => {
  return (
    <div>
      <section className="hero bg-warning-subtle text-black text-center py-5 mb-5">
        <div className="container">
          <h1 className="display-4">Home Services at Your Doorstep</h1>
          <p className="lead">
            Book professional services like cleaning, plumbing, and more with
            ease.
          </p>
        </div>
      </section>

      <section className="services py-2">
        <div className="container text-center">
          <h2 className="mb-4">What Are You Looking For?</h2>

          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="card h-100">
                <img
                  src={Cleaning}
                  className="card-img-top"
                  alt="Home Cleaning"
                />
                <div className="card-body">
                  <h5 className="card-title">Home Cleaning</h5>
                  <p className="card-text">
                    🧽 Our professional team provides thorough and reliable
                    cleaning services tailored to your home. Relax while we do
                    the work!
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card h-100">
                <img src={Plumbing} className="card-img-top" alt="Plumbing" />
                <div className="card-body">
                  <h5 className="card-title">Plumbing</h5>
                  <p className="card-text">
                    🚰 From leaky faucets to repairs, our plumbers provide
                    reliable service, quality work, and fair pricing.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card h-100">
                <img
                  src={Eletrician}
                  className="card-img-top"
                  alt="Electrician"
                />
                <div className="card-body">
                  <h5 className="card-title">Electrician</h5>
                  <p className="card-text">
                    ⚡ From electrical repairs to installations, we provide
                    reliable and professional service.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card h-100">
                <img
                  src={Haircut}
                  className="card-img-top"
                  alt="Haircut for men"
                  height="150"
                />
                <div className="card-body">
                  <h5 className="card-title">Haircut for Men</h5>
                  <p className="card-text">
                    ✨ Get a fresh haircut, a stylish trim, or a new look. Book
                    your appointment today!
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
