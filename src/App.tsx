import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ItalianProducts from './pages/ItalianProducts';
import ModenaisTravel from './pages/ModenaisTravel';
import MalachieImmobilier from './pages/MalachieImmobilier';
import MalachieAuto from './pages/MalachieAuto';
import MalachieFerme from './pages/MalachieFerme';
import Contact from './pages/Contact';

import ChatBot from './components/ChatBot';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen relative overflow-x-hidden">
        <div className="fixed left-0 top-0 bottom-0 w-1 bg-brand-green z-[100] hidden md:block" />
        <div className="fixed right-0 top-0 bottom-0 w-1 bg-brand-red z-[100] hidden md:block" />
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produits-italiens" element={<ItalianProducts />} />
            <Route path="/voyage" element={<ModenaisTravel />} />
            <Route path="/immobilier" element={<MalachieImmobilier />} />
            <Route path="/automobile" element={<MalachieAuto />} />
            <Route path="/agriculture" element={<MalachieFerme />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
}

