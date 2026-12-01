import React from "react";
import { Card, Col, Container, Row } from "react-bootstrap";

const HowItWorks = () => {
  return (
    <Container className="my-5 mt-5 py-5 bg-warning-subtle">
      <h2 className="text-center">How It Works</h2>
      <Row>
        <Col md={4}>
          <Card className="py-4">
            <Card.Body>
              <Card.Title>Choose a service</Card.Title>
              <Card.Text>
                Select a service that fits your needs from our wide range.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="py-4">
            <Card.Body>
              <Card.Title>Book an Appointment</Card.Title>
              <Card.Text>
                Schedule your sevice at a time that suits you best.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="py-4">
            <Card.Body>
              <Card.Title>Get the job Done</Card.Title>
              <Card.Text>
                Our professional team will arrive and complete the job.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default HowItWorks;
