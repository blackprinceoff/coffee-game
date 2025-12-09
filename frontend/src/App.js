import './App.css';
import Header from './components/Header';
import Menu from './components/Menu';
import CoffeeMachine from './components/CoffeeMachine';

function App() {
  return (
    <div className="App">
      <Header />
      
      <div className="game-area">
        {/* Ліва колонка - Меню */}
        <Menu />
        
        {/* Права колонка - Сама машина */}
        <CoffeeMachine />
      </div>
    </div>
  );
}

export default App;