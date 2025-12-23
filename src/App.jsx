import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/sidebar';
import Dashboard from './pages/Dashboard';
import Deals from './pages/Deals';
import Contacts from './pages/Conatcts';

function App() {
  return (
    <Router>
      <div className='flex min-h-screen'>
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contact" element={<Contacts />} />
            <Route path="/Deals" element={<Deals />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
