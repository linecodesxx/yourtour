import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full h-[600px] bg-gray-800 flex items-center justify-center text-center text-white">
      {/* Фоновое изображение */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80" 
          alt="Nature" 
          className="w-full h-full object-cover brightness-75"
        />
      </div>

      <div className="relative z-10 px-4 max-w-3xl mt-16">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">Идеальные<br/>путешествия<br/>существуют</h1>
        <p className="text-sm md:text-base font-light opacity-90 mb-8 max-w-xl mx-auto leading-relaxed">
          Именно совершены вдохновляющие поездки, в таком объеме, в которые можно отправиться в ближайшие выходные.
        </p>
        <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition duration-300">
          Найти тур
        </button>
      </div>
    </section>
  );
};

export default Hero;