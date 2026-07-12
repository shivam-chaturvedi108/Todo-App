import React, { useState, useEffect } from 'react';
import { Container, Toast, ToastContainer, ProgressBar } from 'react-bootstrap';
import Navbar from '../components/Navbar';
import AddTask from '../components/AddTask';
import Stats from '../components/Stats';
import Filter from '../components/Filter';
import TaskList from '../components/TaskList';

const Home = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todoTasks');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastVariant, setToastVariant] = useState('Primary');

  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  const showNotification = (msg, variant = 'primary') => {
    setToastMessage(msg);
    setToastVariant(variant);
    setShowToast(true);
  };

  const handleAddTask = (newTask) => {
    setTasks([newTask, ...tasks]);
    showNotification('Task Added Successfully', 'success');
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
    showNotification('Task Updated', 'primary');
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    showNotification('Task Deleted', 'danger');
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const completed = !t.completed;
        if (completed) showNotification('Task Completed! 🎉', 'success');
        else showNotification('Task unmarked as complete.', 'warning');
        return { ...t, completed };
      }
      return t;
    }));
  };

  const filteredTasks = tasks
    .filter(t => {
      if (filter === 'Pending') return !t.completed;
      if (filter === 'Completed') return t.completed;
      return true;
    })
    .filter(t => t.text.toLowerCase().includes(searchQuery.toLowerCase()));

  // Calculate completion percentage for ProgressBar
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const completionPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />
      
      <Container className="flex-grow-1 mb-5" style={{ maxWidth: '800px' }}>
        <Stats tasks={tasks} />
        
        {totalTasks > 0 && (
          <div className="mb-4">
            <div className="d-flex justify-content-between mb-1">
              <small className="text-muted">Daily Progress</small>
              <small className="text-muted">{completionPercentage}%</small>
            </div>
            <ProgressBar 
              now={completionPercentage} 
              variant={completionPercentage === 100 ? 'success' : 'primary'} 
              style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.1)' }}
            />
          </div>
        )}

        <AddTask onAdd={handleAddTask} />
        <Filter 
          filter={filter} 
          setFilter={setFilter} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <TaskList 
          tasks={filteredTasks}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          onToggleComplete={handleToggleComplete}
        />
      </Container>

      <ToastContainer position="bottom-end" className="p-3" style={{ position: 'fixed', zIndex: 1050 }}>
        <Toast show={showToast} onClose={() => setShowToast(false)} delay={3000} autohide bg="dark">
          <Toast.Header closeVariant="white">
            <strong className={`me-auto text-${toastVariant}`}>
              <i className="bi bi-info-circle-fill me-2"></i>Notification
            </strong>
          </Toast.Header>
          <Toast.Body>{toastMessage}</Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
};

export default Home;
