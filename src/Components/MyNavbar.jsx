import React from "react";
import {
  Container,
  Nav,
  Navbar,
  Form,
  FormControl,
  Button,
} from "react-bootstrap";
import { Link } from "react-router-dom";

const MyNavbar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="fixed-top py-1">
      <Container>
        <Navbar.Brand>Urban Website</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto ">
            <Link to="/" className="mx-3 nav-link">
              Home
            </Link>
            <Link to="/service" className="mx-3 nav-link">
              Services
            </Link>
            <Link to="/beauty" className="mx-3 nav-link">
              Beatuy
            </Link>
            <Link to="/contact" className="mx-3 nav-link">
              Contact
            </Link>
          </Nav>
          {/* Search Bar */}
          <Form className="d-flex my-3">
            <FormControl
              type="location"
              placeholder="location..."
              className="mr-2 mx-3"
              aria-label="locatiion"
            />
          </Form>
          <Form className="d-flex my-3">
            <FormControl
              type="search"
              placeholder="Search"
              className="mr-2 mx-3"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyNavbar;
