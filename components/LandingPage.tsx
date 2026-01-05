
import React, { useState } from 'react';
import { 
  EXPERT_NAME, 
  WHATSAPP_LINK, 
  INSTAGRAM_LINK, 
  MAIN_HERO_IMAGE, 
  AUTHORITY_IMAGES, 
  GALLERY_IMAGES, 
  BACKSTAGE_IMAGES 
} from '../constants.tsx';
import { 
  Check, 
  MessageCircle, 
  Calendar, 
  Award, 
  ShieldCheck, 
  Sparkles, 
  Instagram,
  ArrowRight,
  Maximize2,
  X
} from 'lucide-react';

const ProgressiveImage = ({ src, alt, className, priority = false }: { src: string, alt: string, className?: string, priority?: boolean }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className} bg-pink-50/50`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-lg'}`}
      />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

const LandingPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const CTAButton = ({ text, subtext, variant = 'primary' }: { text: string; subtext?: string; variant?: 'primary' | 'secondary' }) => (
    <a 
      href={WHATSAPP_LINK} 
      target="_blank"
      rel="noopener noreferrer"
      className={`flex flex-col items-center justify-center w-full py-5 px-6 rounded-full shadow-2xl transition-all transform active:scale-95 group ${variant === 'primary' ? 'bg-rose-950 text-white hover:bg-rose-900' : 'bg-pink-500 text-white hover:bg-pink-600'}`}
    >
      <span className="text-lg font-bold flex items-center gap-2 uppercase tracking-wide text-center">
        <MessageCircle className="w-5 h-5 fill-current" />
        {text}
      </span>
      {subtext && <span className="text-xs opacity-80 font-light">{subtext}</span>}
    </a>
  );

  return (
    <div className="w-full">
      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-6 right-6 text-white"><X className="w-8 h-8" /></button>
          <img src={selectedImage} className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-scaleIn" />
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col">
        <div className="absolute inset-0 z-0">
          <ProgressiveImage 
            src={MAIN_HERO_IMAGE} 
            alt={EXPERT_NAME} 
            className="w-full h-full"
            priority={true}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF9] via-[#FDFBF9]/40 to-transparent"></div>
        </div>

        <div className="relative z-10 mt-auto px-6 pb-12 pt-40 max-w-4xl mx-auto">
          <span className="text-rose-900 font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">Referência em Harmonização Natural</span>
          <h1 className="text-5xl font-serif text-rose-950 leading-tight mb-4">
            Olá, eu sou a <br/>
            <span className="italic text-pink-700">{EXPERT_NAME}</span>
          </h1>
          <p className="text-gray-700 text-lg mb-8 max-w-md font-light">
            Especialista em realçar sua beleza natural com segurança, elegância e um toque de exclusividade.
          </p>
          <div className="max-w-xs">
            <CTAButton text="Agendar consulta agora" subtext="Inicie sua transformação aqui" />
          </div>
          <p className="text-[10px] text-gray-400 mt-3 text-center italic max-w-xs">Atendimento personalizado e sem compromisso.</p>
        </div>
      </section>

      {/* QUEM SOU EU */}
      <section className="px-6 py-20 bg-rose-950 text-white overflow-hidden">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <ProgressiveImage 
              src={AUTHORITY_IMAGES[0]} 
              alt="Dra Lorrane - Autoridade" 
              className="rounded-3xl shadow-2xl w-full aspect-[4/5]" 
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-pink-500/20 backdrop-blur-xl rounded-full flex items-center justify-center p-4 border border-white/10 animate-pulse">
              <span className="text-[10px] text-center font-bold tracking-tighter uppercase text-pink-100">Harmonização Facial de 🩷</span>
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl font-serif">Beleza que <br/>não grita, sussurra.</h2>
            <p className="text-white/80 leading-relaxed text-lg font-light">
              Minha missão vai além de preencher rugas. Eu acredito que a harmonização deve ser uma ferramenta de autoestima, devolvendo ao seu rosto o frescor e a harmonia que o tempo suavizou.
            </p>
            <ul className="space-y-4">
              {[
                "Avaliação facial completa e individualizada",
                "Produtos de altíssima qualidade (Gold Standard)",
                "Foco absoluto em resultados naturais e elegantes",
                "Experiência centrada no seu bem-estar e segurança"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-pink-400 rounded-full p-1"><Check className="w-3 h-3 text-rose-950" /></div>
                  <span className="text-white/90 text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <a href={INSTAGRAM_LINK} target="_blank" className="inline-flex items-center gap-2 text-pink-300 font-medium hover:text-pink-200 transition-all group">
                Acompanhe meu dia a dia <Instagram className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTADOS REAIS (GALLERY) */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-serif text-rose-950 mb-4">Resultados que inspiram</h2>
          <p className="text-gray-500 max-w-lg mx-auto italic">Cada rosto é único. Meu método respeita suas proporções e realça sua melhor versão.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {GALLERY_IMAGES.map((img, i) => (
            <div 
              key={i} 
              className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer shadow-sm hover:shadow-xl transition-all"
              onClick={() => setSelectedImage(img)}
            >
              <ProgressiveImage src={img} alt={`Resultado ${i + 1}`} className="w-full h-full" />
              <div className="absolute inset-0 bg-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Maximize2 className="text-white w-6 h-6" />
              </div>
            </div>
          ))}
        </div>
        
        <p className="text-[10px] text-gray-400 text-center mt-12 uppercase tracking-widest">Atenção: Os resultados podem variar de acordo com cada paciente.</p>
      </section>

      {/* MAIS PROVAS (BASTIDORES) */}
      <section className="py-24 overflow-hidden bg-rose-50">
        <div className="px-6 mb-12 text-center">
          <h2 className="text-3xl font-serif text-rose-950 mb-4">Além dos resultados</h2>
          <p className="text-gray-500 text-sm">Um pouco do meu dia a dia, consultório e paixão pela profissão.</p>
        </div>

        <div className="flex gap-4 overflow-x-auto px-6 pb-8 snap-x no-scrollbar">
          {BACKSTAGE_IMAGES.map((img, i) => (
            <div key={i} className="snap-center shrink-0 w-[280px] aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
              <ProgressiveImage src={img} alt={`Bastidores ${i + 1}`} className="w-full h-full" />
            </div>
          ))}
        </div>
      </section>

      {/* POR QUE CONFIAR */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-rose-950">Por que me escolher?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <Award />, title: "Expertise Técnica", desc: "Formação contínua nas técnicas mais avançadas do mercado mundial." },
              { icon: <ShieldCheck />, title: "Segurança em 1º Lugar", desc: "Protocolos rigorosos para garantir um procedimento seguro e tranquilo." },
              { icon: <Sparkles />, title: "Olhar Artístico", desc: "Equilíbrio entre ciência e arte para resultados que ninguém diz que 'fez'." },
              { icon: <Calendar />, title: "Atendimento Exclusivo", desc: "Agenda controlada para dedicar tempo e atenção total a você." }
            ].map((card, i) => (
              <div key={i} className="bg-pink-50 p-8 rounded-3xl shadow-sm border border-pink-100 flex flex-col items-center text-center group hover:bg-rose-950 hover:text-white transition-all duration-300">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-rose-900 group-hover:bg-rose-900 group-hover:text-white transition-all shadow-sm">
                  {React.cloneElement(card.icon as React.ReactElement, { className: "w-8 h-8" })}
                </div>
                <h3 className="text-xl font-serif mb-3 tracking-wide">{card.title}</h3>
                <p className="text-sm opacity-70 leading-relaxed font-light">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA INTERMEDIARIO */}
      <section className="px-6 py-16 bg-rose-950 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-pink-500/5 pointer-events-none"></div>
        <div className="max-w-md mx-auto space-y-6 relative z-10">
          <p className="text-lg italic opacity-80">"Ainda tem dúvidas sobre qual procedimento é ideal para você?"</p>
          <CTAButton text="Quero saber mais" subtext="Fale diretamente comigo" variant="secondary" />
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif text-rose-950 text-center mb-16">Sua experiência personalizada</h2>
          
          <div className="space-y-12 relative before:absolute before:left-[1.5rem] md:before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-pink-100 before:z-0">
            {[
              { num: "01", title: "Primeiro Contato", desc: "Via WhatsApp, tiramos suas dúvidas iniciais e alinhamos as expectativas." },
              { num: "02", title: "Avaliação Presencial", desc: "Analisamos cada detalhe do seu rosto para criar um plano exclusivo." },
              { num: "03", title: "O Procedimento", desc: "Tudo feito com calma, segurança e foco no resultado mais harmônico." }
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col md:flex-row items-center gap-6 group">
                <div className="w-12 h-12 bg-rose-950 text-white rounded-full flex items-center justify-center font-serif text-xl shadow-lg shrink-0 group-hover:bg-pink-500 transition-colors">
                  {step.num}
                </div>
                <div className="bg-[#FDFBF9] p-8 rounded-3xl border border-pink-50 flex-1 shadow-sm group-hover:shadow-md transition-all">
                  <h4 className="text-xl font-bold text-rose-950 mb-2">{step.title}</h4>
                  <p className="text-gray-600 text-sm font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-6 py-24 bg-rose-950 relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8 italic">
            Pronta para descobrir o <br/>potencial máximo da sua beleza?
          </h2>
          <p className="text-xl opacity-80 mb-12 font-light">
            Clique no botão abaixo para agendar sua primeira consulta e dar o primeiro passo para sua melhor versão.
          </p>
          <div className="max-w-sm mx-auto">
            <CTAButton text="Agendar minha consulta" subtext="Atendimento 100% exclusivo" variant="secondary" />
          </div>
          <p className="text-pink-300/60 mt-6 text-sm flex items-center justify-center gap-2 font-light tracking-wide">
            <ShieldCheck className="w-4 h-4" /> Procedimento seguro e natural
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-12 bg-white text-center border-t border-gray-100">
        <div className="max-w-4xl mx-auto space-y-6">
          <h3 className="signature text-4xl text-rose-950">{EXPERT_NAME}</h3>
          <p className="text-gray-400 text-[10px] tracking-[0.2em] uppercase">Harmonização Facial • Espírito Santo • Brasil</p>
          
          <div className="flex justify-center gap-6">
            <a href={INSTAGRAM_LINK} target="_blank" className="text-rose-950 hover:text-pink-600 transition-all transform hover:scale-110"><Instagram className="w-6 h-6" /></a>
            <a href={WHATSAPP_LINK} target="_blank" className="text-rose-950 hover:text-pink-600 transition-all transform hover:scale-110"><MessageCircle className="w-6 h-6" /></a>
          </div>

          <div className="pt-8 text-[10px] text-gray-300 uppercase tracking-widest space-y-2 font-light">
            <p>© {new Date().getFullYear()} {EXPERT_NAME}. Todos os direitos reservados.</p>
            <p>CRO 123456</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
