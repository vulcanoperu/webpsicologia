import React from 'react';

const PageHeader = ({ title, subtitle }) => {
  return (
    <section className="pt-40 pb-24 lg:pt-48 lg:pb-28 bg-[#1C1A18] relative overflow-hidden border-b border-stone-800">
      {/* Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-orange-900/10 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-orange-900/8 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container-site relative z-10 text-center flex flex-col items-center">
        <div className="w-10 h-1 bg-orange-600 mb-8 rounded-full"></div>
        <h1 className="text-5xl md:text-6xl font-serif text-[#FDFBF7] mb-5 leading-[1.1]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-stone-400 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHeader;
