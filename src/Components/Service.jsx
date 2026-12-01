import React from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import Cleaning from "./../assets/Cleaning.jpeg";
import Plumbing from "./../assets/plumbing.jpeg";
import Beauty from "./../assets/beauty.jpeg";
import Eletrician from "./../assets/eletrician.jpeg";

const Service = () => {
  return (
    <Container className="bg-secondary-subtle px-4 py-5 mb-4 mt-5">
      <h2 className="text-center my-4">Our Popular Services</h2>
      <Row>
        <Col sm={12} md={6} lg={4}>
          <Card>
            <Card.Img variant="top" src={Cleaning} />
            <Card.Body>
              <Card.Title>Cleaning</Card.Title>
              <Card.Text>
                "🧽Every Time! Our professional team provides thorough, reliable
                cleaning services tailored to your home. Relax while we do the
                work! Call now for a free quote!"
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={12} md={6} lg={4}>
          <Card>
            <Card.Img variant="top" src={Plumbing} />
            <Card.Body>
              <Card.Title>Plumbing</Card.Title>
              <Card.Text>
                "🚰From leaky faucets to full system repairs, our expert
                plumbers are here to provide quick service. Quality work, fair
                pricing, and customer satisfaction guaranteed."
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={12} md={6} lg={4}>
          <Card>
            <Card.Img variant="top" src={Beauty} />
            <Card.Body>
              <Card.Title>Beauty Services</Card.Title>
              <Card.Text>
                Book beauty professionals for hair, skin and makeup.Discover the
                secret to flawless beauty with our expert services tailored just
                for YOU. Whether it’s calming massage, we’ve got everything to
                make you feel confident and radiant.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={12} md={6} lg={4}>
          <Card>
            <Card.Img variant="top" src={Eletrician} />
            <Card.Body>
              <Card.Title>Eletrician</Card.Title>
              <Card.Text>
                "⚡ Need an Electrician You Can Trust? From rewiring to
                emergency repairs, we handle it all with precision and care.
                Fast, reliable, and licensed service you can count on."
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Service;
