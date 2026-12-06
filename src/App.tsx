
import Header from './components/Header';
import Hero from './components/Hero';
import Tours from './components/Tours';
import BookingForm from './components/BookingForm';

function App() {
  return (
    <div className="min-h-screen bg-[#F9F9F7] font-sans text-gray-900">
      <Header />
      <main>
        <Hero />
        <Tours />
        <BookingForm />
  
        <CallToAction /> {/* Блок "Пора в путешествие" */}
      </main>
    </div>
  );
}

// Вынесем CTA сюда или в отдельный файл
const CallToAction = () => (
  <section className="py-20 px-4 max-w-7xl mx-auto text-center">
    <div className="bg-gray-200 rounded-3xl overflow-hidden relative flex flex-col md:flex-row items-center justify-center p-8 gap-8">
        <div className="w-full md:w-1/3 h-64 bg-gray-400 rounded-2xl overflow-hidden relative">
             {/* Заглушка вместо фото */}
             <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80" alt="Mountain" className="object-cover w-full h-full"/>
        </div>
        <div className="text-left md:w-1/2">
            <h2 className="text-4xl font-bold mb-4">Пора в путешествие<br/>вместе с нами!</h2>
            <p className="text-gray-600 mb-6">Надевай на почту и узнай подробности</p>
            <a href="mailto:yourtour@gmail.com" className="border-b border-gray-400 pb-1 hover:text-teal-600 transition">yourtour@gmail.com</a>
        </div>
    </div>
  </section>
);

export default App;