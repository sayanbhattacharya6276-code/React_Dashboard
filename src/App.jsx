// App.jsx
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import './App.scss';

const App = () => {
  const [activeMenu, setActiveMenu] = useState('Dashboard');

  return (
    <div className="app-container">
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      <MainContent activeMenu={activeMenu} />
    </div>
  );
};

export default App;