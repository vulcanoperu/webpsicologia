import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set colors conditionally based on scroll state
  const textColor = isScrolled ? 'text-stone-800' : 'text-[#FDFBF7]';
  const linkColor = isScrolled ? 'text-stone-500 hover:text-orange-600' : 'text-stone-300 hover:text-[#FDFBF7]';
  const logoColor = isScrolled ? 'text-stone-800 group-hover:text-orange-700' : 'text-[#FDFBF7] group-hover:text-orange-400';
  const btnClass = isScrolled 
    ? 'bg-orange-700 text-[#FDFBF7] hover:bg-stone-800' 
    : 'bg-[#FDFBF7] text-stone-900 hover:bg-orange-500 hover:text-[#FDFBF7]';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-[#FDFBF7]/95 backdrop-blur-md py-4 shadow-[0_1px_0_0_rgba(28,25,23,0.05)]' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center transition-all h-auto">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer group">
            <Link to="/">
              <span className={`font-serif font-medium text-xl tracking-tight transition-colors duration-300 ${logoColor}`}>
                Claudia Ochoa
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10 lg:space-x-12">
            <Link to="/enfoque" className={`text-xs font-bold tracking-widest uppercase transition-colors ${linkColor}`}>Enfoque</Link>
            <Link to="/especialidades" className={`text-xs font-bold tracking-widest uppercase transition-colors ${linkColor}`}>Especialidades</Link>
            <Link to="/experiencia" className={`text-xs font-bold tracking-widest uppercase transition-colors ${linkColor}`}>Experiencia</Link>
            <button className={`${btnClass} px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-500`}>
              Agendar Sesión
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={textColor}>
              {isMobileMenuOpen ? <X className="h-6 w-6 stroke-[1.5]" /> : <Menu className="h-6 w-6 stroke-[1.5]" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FDFBF7] absolute w-full left-0 top-full shadow-2xl">
          <div className="px-6 py-8 flex flex-col space-y-6">
            <Link to="/enfoque" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif text-stone-800">Enfoque</Link>
            <Link to="/especialidades" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif text-stone-800">Especialidades</Link>
            <Link to="/experiencia" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif text-stone-800">Experiencia</Link>
            <button className="bg-orange-700 text-[#FDFBF7] px-6 py-4 rounded-full text-xs font-bold tracking-widest uppercase w-full mt-4">
              Agendar Sesión
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
