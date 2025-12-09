import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Menu from './components/Menu';
import CoffeeMachine from './components/CoffeeMachine';
import Stats from './components/Stats';

function App() {
  const [money, setMoney] = useState(100);
  const [resources, setResources] = useState({ beans: 100, milk: 200 });
  const [status, setStatus] = useState("Очікування...");
  const [isCooking, setIsCooking] = useState(false); // Стан для анімації

  // --- ФУНКЦІЯ: Приготування кави ---
  const handleCook = (coffeeItem) => {
    // 0. Якщо вже готується - ігноруємо кліки
    if (isCooking) return;

    // 1. Перевіряємо, чи вистачає ресурсів
    if (resources.beans < coffeeItem.req.beans) {
      setStatus("❌ Не вистачає зерен! Купіть у магазині.");
      return;
    }
    if (resources.milk < coffeeItem.req.milk) {
      setStatus("❌ Не вистачає молока! Купіть у магазині.");
      return;
    }

    // 2. Якщо все ок — починаємо процес
    setIsCooking(true); // Вмикаємо анімацію
    setStatus(`⏳ Готується ${coffeeItem.name}...`);
    
    // Імітація часу (через 1.5 секунди кава готова)
    setTimeout(() => {
      // Знімаємо ресурси
      setResources(prev => ({
        beans: prev.beans - coffeeItem.req.beans,
        milk: prev.milk - coffeeItem.req.milk
      }));

      // Додаємо гроші
      setMoney(prev => prev + coffeeItem.price);
      
      // Оновлюємо статус і вимикаємо анімацію
      setStatus(`✅ ${coffeeItem.name} готовий! Ви заробили ${coffeeItem.price} грн.`);
      setIsCooking(false);
    }, 1500);
  };

  // --- ФУНКЦІЯ: Купівля продуктів ---
  const handleBuy = (type) => {
    if (type === 'beans') {
      if (money >= 10) {
        setMoney(prev => prev - 10);
        setResources(prev => ({ ...prev, beans: prev.beans + 100 }));
        setStatus("🛍️ Куплено зерна (+100г)!");
      } else {
        setStatus("💸 Немає грошей на зерна!");
      }
    } 
    else if (type === 'milk') {
      if (money >= 15) {
        setMoney(prev => prev - 15);
        setResources(prev => ({ ...prev, milk: prev.milk + 500 }));
        setStatus("🛍️ Куплено молоко (+500мл)!");
      } else {
        setStatus("💸 Немає грошей на молоко!");
      }
    }
  };

  return (
    <div className="App">
      <Header />
      
      {/* Панель статистики */}
      <Stats money={money} resources={resources} onBuy={handleBuy} />

      <div className="game-area">
        {/* Меню: передаємо disabled={isCooking}, щоб блокувати кнопки під час роботи */}
        <Menu onCook={handleCook} disabled={isCooking} />
        
        {/* Кавоварка: передаємо статус і стан анімації */}
        <CoffeeMachine status={status} isCooking={isCooking} />
      </div>
    </div>
  );
}

export default App;