import React, { useState } from 'react';
import { Card, Badge, Button, Modal, Form } from 'react-bootstrap';
import { format, parseISO, isValid } from 'date-fns';

const TaskItem = ({ task, onUpdate, onDelete, onToggleComplete }) => {
  const [showEdit, setShowEdit] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editDate, setEditDate] = useState(task.date);
  const [editPriority, setEditPriority] = useState(task.priority);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editText.trim()) return;
    onUpdate({
      ...task,
      text: editText,
      date: editDate,
      priority: editPriority
    });
    setShowEdit(false);
  };

  const getPriorityColor = (prio) => {
    switch (prio) {
      case 'High': return 'danger';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'primary';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'No Date';
    try {
      const parsed = parseISO(dateStr);
      if (isValid(parsed)) return format(parsed, 'dd MMM yyyy');
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  return (
    <>
      <Card className={`mb-3 ${task.completed ? 'opacity-75' : ''}`}>
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start">
            <div className="d-flex align-items-start gap-3">
              <div 
                className="mt-1 fs-5 cursor-pointer text-primary" 
                onClick={() => onToggleComplete(task.id)}
                style={{ cursor: 'pointer' }}
              >
                {task.completed ? <i className="bi bi-check-square-fill"></i> : <i className="bi bi-square"></i>}
              </div>
              <div>
                <h5 className={`mb-1 ${task.completed ? 'text-decoration-line-through text-muted' : ''}`}>
                  {task.text}
                </h5>
                <div className="d-flex flex-wrap gap-2 mt-2">
                  <Badge bg="secondary" text="light" className="fw-normal">
                    <i className="bi bi-calendar-event me-1"></i>
                    {formatDate(task.date)}
                  </Badge>
                  {task.completed ? (
                    <Badge bg="success" className="fw-normal">
                      <i className="bi bi-check-circle-fill me-1"></i>Completed
                    </Badge>
                  ) : (
                    <Badge bg={getPriorityColor(task.priority)} text={task.priority === 'Medium' ? 'dark' : 'light'} className="fw-normal">
                      <i className="bi bi-exclamation-circle-fill me-1"></i>{task.priority} Priority
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <hr className="border-secondary opacity-25 my-3" />
          
          <div className="d-flex justify-content-end gap-2">
            {task.completed ? (
              <Button variant="outline-warning" size="sm" onClick={() => onToggleComplete(task.id)}>
                <i className="bi bi-arrow-counterclockwise me-1"></i>Undo
              </Button>
            ) : (
              <Button variant="outline-primary" size="sm" onClick={() => setShowEdit(true)}>
                <i className="bi bi-pencil me-1"></i>Edit
              </Button>
            )}
            <Button variant="outline-danger" size="sm" onClick={() => onDelete(task.id)}>
              <i className="bi bi-trash me-1"></i>Delete
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
        <Modal.Header closeButton closeVariant="white">
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleEditSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Task</Form.Label>
              <Form.Control
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Due Date</Form.Label>
              <Form.Control
                type="date"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Priority</Form.Label>
              <Form.Select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value)}
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </Form.Select>
            </Form.Group>
            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={() => setShowEdit(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Save Changes
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default TaskItem;
