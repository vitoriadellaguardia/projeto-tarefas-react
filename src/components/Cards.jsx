// src/components/TaskCard.jsx
import React from 'react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{task.title}</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="p-1 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer"
            aria-label="Editar tarefa"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-200 cursor-pointer"
            aria-label="Deletar tarefa"
          >
            🗑️
          </button>
        </div>
      </div>
      <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">{task.description}</p>
      <div className="text-xs text-gray-400 dark:text-gray-500">{task.date}</div>
    </div>
  );
};

export default TaskCard;