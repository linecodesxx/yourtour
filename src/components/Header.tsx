import React from 'react';

const Header = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-10 px-6 py-6 text-white flex justify-between items-center max-w-7xl mx-auto">
      <div className="text-2xl font-bold tracking-wide">YourTour</div>
      <nav className="hidden md:flex gap-8 text-sm font-medium">
        <a href="#" className="hover:text-gray-300">Туры</a>
        <a href="#" className="hover:text-gray-300">Создать тур</a>
        <a href="#" className="hover:text-gray-300">Отзывы</a>
        <a href="#" className="hover:text-gray-300">Истории</a>
      </nav>
      <div className="text-sm font-medium">+7 999 999 99 99</div>
    </header>
  );
};

export default Header;