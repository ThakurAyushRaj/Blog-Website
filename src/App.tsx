import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WhatIsCRMPage from './pages/WhatIsCRMPage';
import BenefitsPage from './pages/BenefitsPage';
import CompaniesPage from './pages/CompaniesPage';
import CRMDetailPage from './pages/CRMDetailPage';
import ArticlePage from './pages/ArticlePage';
import ArticlesPage from './pages/ArticlesPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/what-is-crm" element={<WhatIsCRMPage />} />
            <Route path="/benefits" element={<BenefitsPage />} />
            <Route path="/companies" element={<CompaniesPage />} />
            <Route path="/companies/:id" element={<CRMDetailPage />} />
            <Route path="/article/:id" element={<ArticlePage />} />
            <Route path="/articles" element={<ArticlesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
// comment