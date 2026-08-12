import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { Solutions } from './pages/Solutions';
import { Projects } from './pages/Projects';
import { CalculatorPage } from './pages/CalculatorPage';
import { RequestQuotePage } from './pages/RequestQuotePage';
import { About } from './pages/About';
import { ProcessPage } from './pages/ProcessPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';

import { ReactLenis } from 'lenis/react';
import { LanguageProvider } from './context/LanguageContext';
import './locale-indic.css';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <LanguageProvider>
      <ReactLenis root>
        <Router>
          <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-[#0077C8] selection:text-white">
          {/* Navigation */}
          <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/request-quote" element={<RequestQuotePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/faqs" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Fallback to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Corporate Footer */}
        <Footer />
      </div>
    </Router>
  </ReactLenis>
</LanguageProvider>
  );
}

export default App;
