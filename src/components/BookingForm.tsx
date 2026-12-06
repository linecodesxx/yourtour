import React from 'react';

const BookingForm = () => {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Собери свой тур</h2>
        <p className="text-gray-500 text-sm max-w-lg mx-auto">Идеальные события вдохновляют людей, а также рамки и место обучения кадров</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Поля */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Имя</label>
            <input type="text" placeholder="Введите ваше имя" className="bg-gray-100 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Направление</label>
            <select className="bg-gray-100 p-3 rounded-lg outline-none text-gray-500 focus:ring-2 focus:ring-teal-500">
                <option>Куда хотите ехать</option>
                <option>Горы</option>
                <option>Море</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Email</label>
            <input type="email" placeholder="example@mail.com" className="bg-gray-100 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Телефон</label>
            <input type="tel" placeholder="+7 (___) ___ ____" className="bg-gray-100 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Дата от</label>
            <input type="text" placeholder="ДД.ММ.ГГГГ" className="bg-gray-100 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Дата до</label>
            <input type="text" placeholder="ДД.ММ.ГГГГ" className="bg-gray-100 p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <label className="text-sm font-medium">Комментарий</label>
            <textarea rows="4" className="bg-gray-100 p-3 rounded-lg outline-none resize-none focus:ring-2 focus:ring-teal-500"></textarea>
          </div>

          {/* Радио и чекбокс */}
          <div className="md:col-span-2 flex flex-col gap-4 mt-2">
             <div className="flex flex-col gap-2">
                 <span className="text-sm font-medium">Вам есть 18 лет?</span>
                 <div className="flex gap-4">
                     <label className="flex items-center gap-2 cursor-pointer">
                         <input type="radio" name="age" className="accent-teal-700" defaultChecked /> Да
                     </label>
                     <label className="flex items-center gap-2 cursor-pointer">
                         <input type="radio" name="age" className="accent-teal-700" /> Нет
                     </label>
                 </div>
             </div>

             <label className="flex items-start gap-2 text-xs text-gray-500 cursor-pointer mt-2">
                 <input type="checkbox" className="mt-1 accent-teal-700" />
                 <span>Я согласен на <a href="#" className="underline">обработку персональных данных</a> и принимаю <a href="#" className="underline">Политику конфиденциальности</a>.</span>
             </label>
          </div>

          <div className="md:col-span-2 flex gap-4 mt-4">
              <button type="submit" className="bg-teal-800 text-white px-8 py-3 rounded-lg font-medium hover:bg-teal-900 transition w-full md:w-auto">Найти тур</button>
              <button type="button" className="bg-teal-100 text-teal-900 px-8 py-3 rounded-lg font-medium hover:bg-teal-200 transition w-full md:w-auto">Сбросить</button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default BookingForm;