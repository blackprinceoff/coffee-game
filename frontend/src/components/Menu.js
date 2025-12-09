import React from 'react';

// Додали вимоги до ресурсів (beans - грами, milk - мілілітри)
const coffeeList = [
  { id: 1, name: 'Еспресо', price: 25, icon: '☕', req: { beans: 10, milk: 0 } },
  { id: 2, name: 'Капучино', price: 40, icon: '🥛', req: { beans: 10, milk: 100 } },
  { id: 3, name: 'Лате', price: 45, icon: '🥤', req: { beans: 10, milk: 150 } },
  { id: 4, name: 'Американо', price: 30, icon: '🏺', req: { beans: 10, milk: 20 } },
];

function Menu({ onCook }) {
  return (
    <div className="card" style={{ minWidth: '320px' }}>
      <h3>📜 Меню</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {coffeeList.map((coffee) => (
          <div key={coffee.id} style={itemStyle}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '24px' }}>{coffee.icon}</span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 'bold' }}>{coffee.name}</div>
                <div style={{ fontSize: '12px', color: '#555' }}>
                   Витрати: {coffee.req.beans}г зерен, {coffee.req.milk}мл молока
                </div>
              </div>
            </div>

            <button style={smallButtonStyle} onClick={() => onCook(coffee)}>
              {coffee.price} грн
            </button>
            
          </div>
        ))}
      </div>
    </div>
  );
}

const itemStyle = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  padding: '10px', borderBottom: '1px solid #eee', backgroundColor: '#fafafa', borderRadius: '8px'
};

const smallButtonStyle = {
  padding: '5px 15px', fontSize: '14px', backgroundColor: '#6f4e37',
  color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer'
};

export default Menu;