import React from 'react';

function CoffeeMachine({ status, isCooking }) { // <--- Додали isCooking
  return (
    <div className="card" style={{ flexGrow: 1 }}>
      <h3>⚙️ Кавоварка</h3>
      <div style={{ 
          height: '250px', // Трохи збільшили висоту
          backgroundColor: '#333', 
          borderRadius: '10px', 
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          padding: '20px'
      }}>
        
        {/* Показуємо статус */}
        <h2 style={{ marginBottom: '20px' }}>{status}</h2>

        {/* Якщо готується - показуємо смужку, якщо ні - робота */}
        {isCooking ? (
          <div className="progress-container">
            <div className="progress-bar filling"></div>
          </div>
        ) : (
          <div style={{ fontSize: '60px' }}>🤖</div>
        )}
        
      </div>
    </div>
  );
}

export default CoffeeMachine;