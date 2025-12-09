import React from 'react';

function CoffeeMachine() {
  return (
    <div className="card" style={{ flexGrow: 1 }}>
      <h3>⚙️ Кавоварка</h3>
      <div style={{ 
          height: '200px', 
          backgroundColor: '#333', 
          borderRadius: '10px', 
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column'
      }}>
        <p>Статус: Очікування...</p>
        <div style={{ fontSize: '50px' }}>🤖</div>
      </div>
      <p>Оберіть напій з меню зліва</p>
    </div>
  );
}

export default CoffeeMachine;