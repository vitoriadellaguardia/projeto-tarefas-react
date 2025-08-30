// src/components/TaskList.jsx
import React from 'react';
import TaskCard from './Cards';

const TaskList = ({ tasks, onEditTask, onDeleteTask, onOpenModal }) => {
  return (
    <div className="px-[60px] pt-[60px]">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-[36px] text-gray-600 dark:text-gray-300">Tarefas</h2>
        <button
          onClick={onOpenModal}
          className="h-[46px] flex gap-2 items-center bg-black nova-tarefa-btn rounded px-4 text-white fill-white uppercase font-bold text-[12px] hover:bg-gray-800 transition-colors duration-200 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
          </svg>
          Nova tarefa
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-8">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 col-span-full">
            Nenhuma tarefa encontrada.
          </p>
        )}
      </div>
    </div>
  );
};

export default TaskList;