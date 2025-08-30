// src/App.jsx
import { useState, useEffect } from 'react';
import TaskList from './components/NewTarefa';
import Header from './components/Header';
import Modal from './components/Modal';

// Mock de dados para começar
const initialTasks = [
  { id: 1, title: 'Título da tarefa', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', date: '24/07/2024' },
  { id: 2, title: 'Outra tarefa', description: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', date: '25/07/2024' },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#000000';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f3f4f6';
    }
  }, [isDarkMode]);



  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleAddTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks, { ...newTask, id: Date.now(), date: new Date().toLocaleDateString('pt-BR') }]);
    setIsModalOpen(false);
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(prevTasks =>
      prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task))
    );
    setEditingTask(null);
    setIsModalOpen(false);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Você tem certeza que deseja excluir esta tarefa?")) {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    }
  };

  const openModalForEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 transition-colors duration-300">
      <div className="container mx-auto p-4 sm:p-8">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onToggleDarkMode={toggleDarkMode}
          isDarkMode={isDarkMode}
        />
        
        <TaskList
          tasks={filteredTasks}
          onEditTask={openModalForEdit}
          onDeleteTask={handleDeleteTask}
          onOpenModal={() => { setEditingTask(null); setIsModalOpen(true); }}
        />
        
        {isModalOpen && (
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={editingTask ? handleUpdateTask : handleAddTask}
            task={editingTask}
          />
        )}
      </div>
    </div>
  );
}

export default App;