// src/components/Modal.jsx
import React, { useState, useEffect } from 'react';

const Modal = ({ isOpen, onClose, onSave, task }) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [task]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '') {
      alert('O título da tarefa é obrigatório.');
      return;
    }
    const savedTask = {
      ...task,
      title,
      description,
      date: new Date().toLocaleDateString('pt-BR'),
    };
    onSave(savedTask);
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-6 sm:p-8 w-11/12 md:w-1/2 lg:w-1/3 transform scale-100 transition-all duration-300">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          {task ? 'Atualizar' : 'Cadastrar'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="title" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Titulo
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-[40px] pl-3 border-2 border-slate-300 focus:border-black rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Digite um titulo"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="description" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Descrição
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="w-full h-[120px] pl-3 border-2 border-slate-300 focus:border-black rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            ></textarea>
          </div>
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-black hover:bg-gray-800 text-white font-semibold shadow-md transition-colors duration-200"
            >
              {task ? 'Editar' : 'Criar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;