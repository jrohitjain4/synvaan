import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ItemDetailPage from './pages/ItemDetailPage';
import Preloader from './components/Preloader';
import WhatsAppFloat from './components/WhatsAppFloat';
import './styles/About.css';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <BrowserRouter>
      {!loaded && <Preloader onFinish={() => setLoaded(true)} />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/item/:slug" element={<ItemDetailPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
      <WhatsAppFloat />
    </BrowserRouter>
  );
}
