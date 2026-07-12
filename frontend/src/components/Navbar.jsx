import React from 'react';
import { Navbar, Container } from 'react-bootstrap';

const TodoNavbar = () => {
  return (
    <Navbar bg="transparent" variant="dark" className="py-3 border-bottom border-secondary mb-4">
      <Container className="justify-content-center">
        <Navbar.Brand className="fs-3 fw-bold text-center m-0 d-flex flex-column align-items-center">
          <div><span className="me-2">📝</span>Todo App</div>
          <small className="fs-6 text-muted fw-normal mt-1">Stay organized every day</small>
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default TodoNavbar;
