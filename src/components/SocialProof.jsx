import React from 'react';
import useReveal from '../hooks/useReveal';

const SocialProof = () => {
  const headRef = useReveal();
  const c1Ref   = useReveal();
  const c2Ref   = useReveal();
  const c3Ref   = useReveal();

  const testimonials = [
    {
      quote: 'Años peleando contra mí misma. Sus sesiones de PNL fueron el interruptor que necesitaba para desbloquear mis miedos más profundos. Hoy vivo mi propósito con ligereza.',
      author: 'Elena M.',
      bg: 'bg-white',
      ref: c1Ref,
      delay: '',
    },
    {
      quote: 'Como emprendedor estaba agotado y mi energía estancada. La terapia holística equilibró todo mi caos interno. Es la mejor inversión que he hecho en mi vida.',
      author: 'Carlos T.',
      bg: 'bg-orange-50',
      ref: c2Ref,
      delay: 'delay-200',
    },
    {
      quote: 'Claudia no te da consejos al aire, te da herramientas reales. Sus reprogramaciones me ayudaron a soltar mis anclas familiares y confiar en mí otra vez.',
      author: 'Lucía F.',
      bg: 'bg-white',
      ref: c3Ref,
      delay: 'delay-400',
    },
  ];

  return (
    <section id="testimonials" className="section-pad bg-[#FDFBF7]">
      <div className="container-site">

        {/* Header */}
        <div ref={headRef} className="reveal text-center mb-20 max-w-3xl mx-auto">
          <div className="eyebrow justify-center mb-6">Historias Reales</div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-800 leading-[1.1]">
            Relatos de quienes se{' '}
            <span className="italic text-orange-600">atrevieron a cambiar.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={t.ref}
              className={`reveal ${t.delay} flex flex-col p-10 rounded-[2rem] ${t.bg} border border-stone-100 shadow-sm hover:shadow-xl hover:shadow-orange-900/10 hover:-translate-y-2 transition-all duration-500 relative`}
            >
              <span className="absolute top-6 left-8 font-serif text-6xl text-orange-200/60 leading-none select-none">"</span>
              <p className="text-stone-600 italic text-[17px] leading-relaxed font-light mt-8 mb-8 flex-grow">
                {t.quote}
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-stone-200/80">
                <div className="w-11 h-11 rounded-full bg-stone-100 flex items-center justify-center font-serif font-semibold text-stone-600">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold tracking-widest text-stone-800 uppercase">{t.author}</p>
                  <p className="text-xs text-stone-400 uppercase tracking-wider mt-0.5">Sesiones Online</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SocialProof;
