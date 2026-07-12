import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onUpdate, onDelete, onToggleComplete }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center text-muted py-5 mt-4 border border-secondary rounded-3" style={{ borderStyle: 'dashed !important', opacity: 0.7 }}>
        <i className="bi bi-clipboard-check display-1 mb-3 d-block opacity-50"></i>
        <h4>No tasks found</h4>
        <p>You're all caught up! Enjoy your day or add a new task.</p>
      </div>
    );
  }

  return (
    <div>
      {tasks.map(task => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
};

export default TaskList;
