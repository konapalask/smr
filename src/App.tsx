import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Home from './pages/Home';
import Story from './pages/Story';
import Architecture from './pages/Architecture';
import ProjectDetail from './pages/ProjectDetail';
import Design from './pages/Design';
import Studio from './pages/Studio';

import CustomCursor from './components/common/CustomCursor';
import ContactModal from './components/common/ContactModal';
import PageTransition from './components/animations/PageTransition';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
};

const AnimatedRoutes: React.FC<{ onOpenChat: () => void }> = ({ onOpenChat }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home onOpenChat={onOpenChat} />
            </PageTransition>
          }
        />
        <Route
          path="/story"
          element={
            <PageTransition>
              <Story onOpenChat={onOpenChat} />
            </PageTransition>
          }
        />
        <Route
          path="/architecture"
          element={
            <PageTransition>
              <Architecture onOpenChat={onOpenChat} />
            </PageTransition>
          }
        />
        <Route
          path="/architecture/:id"
          element={
            <PageTransition>
              <ProjectDetail onOpenChat={onOpenChat} />
            </PageTransition>
          }
        />
        <Route
          path="/design"
          element={
            <PageTransition>
              <Design onOpenChat={onOpenChat} />
            </PageTransition>
          }
        />
        <Route
          path="/studio"
          element={
            <PageTransition>
              <Studio onOpenChat={onOpenChat} />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-black text-white font-sans antialiased selection:bg-white selection:text-black">
        {/* Custom Context-aware Desktop Cursor */}
        <CustomCursor />

        {/* Global Contact Modal */}
        <ContactModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

        {/* Animated Page Router */}
        <AnimatedRoutes onOpenChat={() => setIsChatOpen(true)} />
      </div>
    </Router>
  );
}

export default App;
