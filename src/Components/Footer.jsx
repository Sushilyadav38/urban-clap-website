import React from "react";
import { Col, Container, Row } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4">
      <Container>
        <Row>
          <Col md={6}>
            <h5>UrbanClap Website</h5>
            <p>Providing top-notch services at your doorstep.</p>
          </Col>
          <Col md={6} className="text-md-right">
            <p>Follow Us:</p>
            <a href="#" className="text-white mx-2">
              Facebook
            </a>
            <a href="#" className="text-white mx-2">
              Twitter
            </a>
            <a href="#" className="text-white mx-2">
              Instagram
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
