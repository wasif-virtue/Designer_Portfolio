import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { CustomCursor } from './components/CustomCursor';
import { CinematicOpening } from './components/CinematicOpening';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { GraphicDesignPage } from './pages/GraphicDesignPage';
import { AIPromptEngineeringPage } from './pages/AIPromptEngineeringPage';
import { VideoEditingPage } from './pages/VideoEditingPage';
import { ContactPage } from './pages/ContactPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <div key={location.pathname} className="w-full">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/graphic-design" element={<GraphicDesignPage />} />
          <Route path="/ai-prompt-engineering" element={<AIPromptEngineeringPage />} />
          <Route path="/video-editing" element={<VideoEditingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('adi_intro_completed');
    } catch {
      return true;
    }
  });

  const handlePreloadComplete = () => {
    try {
      sessionStorage.setItem('adi_intro_completed', 'true');
    } catch {
      // ignore storage errors
    }
    setLoading(false);
  };

  return (
    <Router>
      {loading && <CinematicOpening onComplete={handlePreloadComplete} />}
      <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between relative overflow-x-hidden selection:bg-sky-500/20 selection:text-sky-800">
        <CustomCursor />
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
