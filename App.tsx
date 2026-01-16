
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Blog from './pages/Blog';
import BlogPostPage from './pages/BlogPostPage';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import ExpertisePage from './pages/ExpertisePage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            
            {/* Specific SEO Expertise Landing Pages */}
            <Route path="/answer-engine-expert" element={<ExpertisePage type="answer-engine" />} />
            <Route path="/semantic-seo-expert" element={<ExpertisePage type="semantic" />} />
            <Route path="/local-seo-expert" element={<ExpertisePage type="local" />} />
            <Route path="/e-commerce-seo-expert" element={<ExpertisePage type="ecommerce" />} />
            <Route path="/youngest-seo-expert" element={<ExpertisePage type="youngest" />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;
