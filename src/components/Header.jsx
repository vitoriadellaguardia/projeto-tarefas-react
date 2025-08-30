// src/components/Header.jsx
import React from 'react';

const Header = ({ searchTerm, setSearchTerm, onToggleDarkMode, isDarkMode }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-lg flex items-center px-[60px] py-4 duration-150 gap-[20px] rounded">
      <h1 className="font-bold text-[26px] text-gray-900 dark:text-white">Tarefas</h1>
      <input 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white w-[500px] h-[46px] rounded pl-4 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        type="text" 
        placeholder="Pesquisar" 
      />
      <div className="ml-auto">
        <button
          onClick={onToggleDarkMode}
          className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 duration-200 cursor-pointer rounded"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? (
            <i className='bx bxs-sun text-xl sun-icon'></i>
          ) : (
            <i className='bx bxs-moon text-xl'></i>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;