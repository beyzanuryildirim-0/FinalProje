

import { BrowserRouter } from 'react-router-dom';
import { Navbar } from './componets/Navbar';
import { Router } from './Routes/Router';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Router />
      </div>
    </BrowserRouter>
  );
}

export default App;