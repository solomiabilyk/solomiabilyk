import React from 'react';
import Header from './components/Header'; 

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Далі йде решта вашої сторінки */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
        {/* Тут буде ваша сітка з товарами */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
           {/* Картки товарів */}
        </div>
      </main>
    </div>
  );
}

export default App;