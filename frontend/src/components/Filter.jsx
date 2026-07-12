import React from 'react';
import { ButtonGroup, Button, Form, Row, Col } from 'react-bootstrap';

const Filter = ({ filter, setFilter, searchQuery, setSearchQuery }) => {
  return (
    <Row className="mb-4 align-items-center g-3">
      <Col md={6}>
        <ButtonGroup className="w-100">
          <Button 
            variant={filter === 'All' ? 'primary' : 'outline-secondary'} 
            onClick={() => setFilter('All')}
          >
            All
          </Button>
          <Button 
            variant={filter === 'Pending' ? 'primary' : 'outline-secondary'} 
            onClick={() => setFilter('Pending')}
          >
            Pending
          </Button>
          <Button 
            variant={filter === 'Completed' ? 'primary' : 'outline-secondary'} 
            onClick={() => setFilter('Completed')}
          >
            Completed
          </Button>
        </ButtonGroup>
      </Col>
      <Col md={6}>
        <Form.Control
          type="search"
          placeholder="Search task..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </Col>
    </Row>
  );
};

export default Filter;
