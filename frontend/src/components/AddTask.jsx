import React, { useState } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import { v4 as uuidv4 } from 'uuid';

const AddTask = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [date, setDate] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    const newTask = {
      id: uuidv4(),
      text,
      date: date || new Date().toISOString().split('T')[0],
      priority,
      completed: false
    };
    
    onAdd(newTask);
    setText('');
    setDate('');
    setPriority('Medium');
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Row className="g-3">
            <Col md={12}>
              <Form.Control
                type="text"
                placeholder="Enter your task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="py-2"
                required
              />
            </Col>
            <Col md={5}>
              <Form.Control
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="py-2"
              />
            </Col>
            <Col md={5}>
              <Form.Select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="py-2"
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </Form.Select>
            </Col>
            <Col md={2}>
              <Button variant="primary" type="submit" className="w-100 py-2">
                Add Task
              </Button>
            </Col>
          </Row>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AddTask;
