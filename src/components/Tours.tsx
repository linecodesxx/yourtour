import React from 'react';

const tours = [
    { id: 1, title: 'Путешествие в горы', price: 'от 80 000 руб', img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80' },
    { id: 2, title: 'Путешествие в горы', price: 'от 80 000 руб', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80' },
    { id: 3, title: 'Путешествие в горы', price: 'от 80 000 руб', img: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&q=80' },
    { id: 4, title: 'Путешествие в горы', price: 'от 80 000 руб', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80' },
    { id: 5, title: 'Путешествие в горы', price: 'от 80 000 руб', img: 'https://images.unsplash.com/photo-1543169830-ecff4a00a0a9?auto=format&fit=crop&q=80' },
    { id: 6, title: 'Путешествие в горы', price: 'от 80 000 руб', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80' },
];

const Tours = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-4">Выбери свой тур</h2>
      
      {/* Табы */}
      <div className="flex justify-center gap-6 mb-12 text-sm font-medium text-gray-500">
        <span className="text-gray-900 border-b-2 border-yellow-400 pb-1 cursor-pointer">Популярные</span>
        <span className="hover:text-gray-900 cursor-pointer">Авторские</span>
        <span className="hover:text-gray-900 cursor-pointer">Походы</span>
        <span className="hover:text-gray-900 cursor-pointer">Сплавы</span>
        <span className="hover:text-gray-900 cursor-pointer">Велопрогулки</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tours.map((tour) => (
          <div key={tour.id} className="relative h-[450px] rounded-2xl overflow-hidden group cursor-pointer">
            <img src={tour.img} alt={tour.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80"></div>
            
            <div className="absolute top-6 left-6 text-white text-xl font-medium max-w-[200px]">
              {tour.title}
            </div>
            
            <div className="absolute top-16 left-6 text-white/80 text-sm">
              {tour.price}
            </div>

            <div className="absolute bottom-6 left-6 text-white font-medium flex items-center gap-2">
              Подробнее <span>→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tours;