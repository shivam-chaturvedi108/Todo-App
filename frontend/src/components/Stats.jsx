import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';

const Stats = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <Row className="g-3 mb-4">
      <Col md={4}>
        <Card className="text-center h-100">
          <Card.Body>
            <h5 className="text-muted mb-2">Total</h5>
            <h3 className="mb-0 text-primary">{total}</h3>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="text-center h-100">
          <Card.Body>
            <h5 className="text-muted mb-2">Pending</h5>
            <h3 className="mb-0 text-warning">{pending}</h3>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="text-center h-100">
          <Card.Body>
            <h5 className="text-muted mb-2">Done</h5>
            <h3 className="mb-0 text-success">{completed}</h3>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Stats;
