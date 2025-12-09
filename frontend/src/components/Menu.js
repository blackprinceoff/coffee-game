import React from 'react';

// Це наші "фейкові" дані. Потім тут буде відповідь від Spring.
const coffeeList = [
  { id: 1, name: 'Еспресо', price: 25, icon: '☕' },
  { id: 2, name: 'Капучино', price: 40, icon: '🥛' },
  { id: 3, name: 'Лате', price: 45, icon: '🥤' },
  { id: 4, name: 'Американо', price: 30, icon: '🏺' },
];

function Menu() {
  return (
    <div className="card">
      <h3>📜 Меню</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {coffeeList.map((coffee) => (
          <div key={coffee.id} className='itemStyle'>
            <span style={{ fontSize: '24px' }}>{coffee.icon}</span>
            <span>{coffee.name}</span>
            <strong>{coffee.price} грн</strong>
            <button>Приготувати</button>
          </div>
        ))}
      </div>
    </div>
  );
}


export default Menu;