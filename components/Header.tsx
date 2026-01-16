
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
  ];

  const expertises = [
    { name: 'Answer Engine Expert', path: '/answer-engine-expert' },
    { name: 'Semantic SEO Expert', path: '/semantic-seo-expert' },
    { name: 'Local SEO Expert', path: '/local-seo-expert' },
    { name: 'E-commerce SEO Expert', path: '/e-commerce-seo-expert' },
    { name: 'Youngest SEO Expert', path: '/youngest-seo-expert' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-secondary font-black text-xl italic">RG</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-bold text-xl leading-none text-primary`}>Raju Ghosh</span>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">SEO Expert Bangladesh</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-semibold hover:text-primary transition-colors ${
                location.pathname === link.path ? 'text-primary border-b-2 border-primary' : 'text-slate-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Dropdown for Expertise */}
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-1 font-semibold text-slate-600 hover:text-primary transition-colors focus:outline-none"
            >
              <span>Expertise</span>
              <ChevronDown size={16} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropdownOpen && (
              <div className="absolute top-full right-0 mt-4 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden py-2 animate-fadeInUp">
                {expertises.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-6 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link 
            to="/contact" 
            className="bg-primary text-white px-6 py-2.5 rounded-full font-bold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-md"
          >
            Get Free Audit
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-primary p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 transition-transform duration-300 md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '64px' }}
      >
        <div className="flex flex-col p-8 space-y-4 overflow-y-auto max-h-[calc(100vh-64px)]">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-2xl font-bold ${
                location.pathname === link.path ? 'text-primary' : 'text-slate-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="border-t border-slate-100 pt-4">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Our Specializations</p>
            <div className="flex flex-col space-y-3">
              {expertises.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-lg font-bold text-slate-600 hover:text-primary"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <Link 
            to="/contact" 
            className="bg-primary text-white text-center py-4 rounded-xl font-bold text-xl mt-4"
          >
            Free Consultation
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
