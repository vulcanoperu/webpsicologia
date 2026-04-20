import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const navLinks = [
    { label: 'Enfoque',        to: '/enfoque' },
    { label: 'Especialidades', to: '/especialidades' },
    { label: 'Experiencia',    to: '/experiencia' },
  ];

  return (
    <footer className="bg-[#1C1A18] border-t border-stone-800 text-stone-400 pt-20 pb-10">
      <div className="container-site">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-20 mb-16">

          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/">
              <span className="font-serif text-2xl text-[#FDFBF7] tracking-tight hover:text-orange-400 transition-colors">
                Claudia Ochoa
              </span>
            </Link>
            <p className="text-stone-500 max-w-xs mt-5 mb-10 font-light leading-relaxed text-sm">
              Coach de Vida y Terapeuta Holística. Programación Neurolingüística para que cumplas tus más anhelados sueños.
            </p>
            <div className="flex gap-6 text-[10px] tracking-widest uppercase">
              <a href="https://www.facebook.com/TerapiasProgramacionNeurolinguistica" target="_blank" rel="noreferrer"
                 className="hover:text-orange-400 transition-colors">Facebook</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Instagram</a>
              <a href="#" className="hover:text-orange-400 transition-colors">WhatsApp</a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-[#FDFBF7] font-serif text-base mb-5">Navegación</h4>
            <ul className="space-y-3 text-sm font-light">
              {navLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-orange-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-[#FDFBF7] font-serif text-base mb-5">Contacto</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="https://www.facebook.com/TerapiasProgramacionNeurolinguistica" target="_blank" rel="noreferrer"
                     className="hover:text-orange-400 transition-colors">Facebook Page</a></li>
              <li>Lima, Perú</li>
              <li className="pt-4 mt-4 border-t border-stone-800 text-stone-500 leading-relaxed">
                Atención Online Global<br />Presencial en Lima
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] tracking-wider uppercase font-light border-t border-stone-800 pt-8 text-stone-600">
          <p>© {new Date().getFullYear()} Claudia Ochoa. Terapias Holísticas.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-400 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Aviso Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
