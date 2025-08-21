import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { ThemeProvider } from './context/ThemeContext';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import TimelinePage from './pages/journey';
import NotFoundPage from './pages/NotFoundPage';
import ActvFitBrandPage from './pages/MyBrands';
import ContactPage from './pages/ContactPage';
import OurFirms from './pages/OurFirms'; // <-- Add this import

function App() {
  return (
    <Router>
      <ThemeProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/actv-fit-brand" element={<ActvFitBrandPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/ourfirms" element={<OurFirms />} /> {/* <-- Add this route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </Router>
  );
}

export default App;