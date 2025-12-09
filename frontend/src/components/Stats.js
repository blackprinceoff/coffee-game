import React from 'react';

function Stats({ money, resources, onBuy }) {
  return (
    <div className="card" style={{ marginBottom: '20px', backgroundColor: '#fff8e1' }}>
      <h3>🏦 Мій бізнес</h3>
      
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap' }}>
        
        {/* Баланс */}
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'green' }}>
          Гроші: {money} грн
        </div>

        {/* Ресурси */}
        <div>
          <div>🫘 Зерна: {resources.beans} г</div>
          <div>🥛 Молоко: {resources.milk} мл</div>
        </div>

        {/* Магазин - кнопки закупки */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => onBuy('beans')} disabled={money < 10}>
            Купити зерна (10 грн)
          </button>
          <button onClick={() => onBuy('milk')} disabled={money < 15}>
            Купити молоко (15 грн)
          </button>
        </div>

      </div>
    </div>
  );
}

export default Stats;