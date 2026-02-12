
import React, { useEffect, useState } from 'react';
import { VALUE_PROPS, PROJECTS } from './constants';
import FoudreSection from './components/FoudreSection';
import ContactForm from './components/ContactForm';
import FAQSection from './components/FAQSection';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}>
        <div className="font-heading text-2xl tracking-tighter text-foudre-green">
          AYEEDIGITAL
        </div>
        <div className="hidden md:flex gap-8 font-heading text-sm uppercase tracking-widest text-foudre-green">
          <a href="#services" className="hover:text-foudre-pink transition-colors">Services</a>
          <a href="#work" className="hover:text-foudre-pink transition-colors">Work</a>
          <a href="#contact" className="hover:text-foudre-pink transition-colors">Contact</a>
        </div>
        <a href="#contact" className="bg-foudre-green text-white px-6 py-2 rounded-full font-heading text-sm hover:bg-foudre-pink transition-colors shadow-lg">
          GET STARTED
        </a>
      </nav>

      {/* 1. Hero Section */}
      <header className="h-screen flex items-center justify-center relative bg-foudre-light-pink/20 overflow-hidden">
        <div className="container mx-auto px-6 text-center z-10">
          <span className="font-heading text-h1 text-foudre-pink uppercase tracking-[0.4em] block mb-4">THE FUTURE BELONGS TO BRANDS</span>
          <h1 className="font-body text-h2 md:text-[100px] lg:text-[160px] text-foudre-green leading-[0.85] uppercase mb-8">
            THAT TELL <br /> BETTER STORIES
          </h1>
          <p className="font-text text-xl md:text-2xl text-foudre-green/80 mx-auto mb-12 whitespace-nowrap">
            In a world full of noise, we help businesses cut through and get noticed.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button className="bg-foudre-green text-white px-10 py-5 rounded-full font-heading text-lg hover:bg-foudre-pink transition-all shadow-xl hover:-translate-y-1">
              DISCOVER YOURS
            </button>
            <button className="text-foudre-green font-heading text-lg hover:text-foudre-pink transition-colors group">
              VIEW OUR WORK <span className="inline-block transition-transform group-hover:translate-x-2">→</span>
            </button>
          </div>
        </div>

        {/* Hero Background Shapes */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-foudre-pink/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-foudre-green/5 rounded-full blur-[100px] -translate-y-1/3 translate-x-1/4" />
      </header>

      {/* 2. Value Propositions Section (1, 2, 3) */}
      <section id="services" className="bg-white">
        {VALUE_PROPS.map((prop, index) => (
          <div key={prop.id} className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} min-h-[70vh]`}>
            <div className={`w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center ${prop.color} text-white`}>
              <span className="font-heading text-xl opacity-50 mb-4">0{prop.id}</span>
              <h3 className="font-body text-6xl md:text-8xl uppercase tracking-tighter leading-none mb-8">{prop.title}</h3>
              <p className="font-text text-xl opacity-90 max-w-lg leading-relaxed">
                {prop.description}
              </p>
              <button className="mt-12 self-start font-heading border-b-2 border-white/40 hover:border-white transition-colors pb-1">
                LEARN MORE
              </button>
            </div>
            <div className="w-full md:w-1/2 bg-gray-100 overflow-hidden group">
              <img 
                src={prop.image} 
                alt={prop.title} 
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
              />
            </div>
          </div>
        ))}
      </section>

      {/* 3. Manifesto Tagline (Yellow Pebble inspired - Single Line) */}
      <section className="py-40 bg-white overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <p className="font-heading text-sm text-foudre-pink uppercase tracking-widest mb-6">OUR MANIFESTO</p>
          <div className="font-body text-[30px] md:text-[60px] lg:text-[80px] text-foudre-green uppercase tracking-tighter leading-none whitespace-nowrap overflow-hidden">
            <span className="hover:text-foudre-pink transition-colors cursor-default">WE CRAFT STORIES THAT SHIFT CULTURES. </span>
            <span className="hover:text-foudre-pink transition-colors cursor-default">DRIVE TRANSFORMATION. </span>
            <span className="text-foudre-pink hover:text-foudre-green transition-colors cursor-default">DELIVER GROWTH.</span>
          </div>
        </div>
      </section>

      {/* 4. Projects Section (Work) */}
      <section id="work" className="py-24 bg-[#f8f8f8]">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="font-body text-6xl md:text-8xl text-foudre-green uppercase leading-none">OUR WORK</h2>
              <p className="font-text text-lg text-foudre-green/60 mt-4 max-w-lg">
                Powered by engineers, built by creatives, enhanced by intelligence.
              </p>
            </div>
            <button className="hidden md:block font-heading text-foudre-pink hover:underline">VIEW ALL PROJECTS</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <div key={project.id} className="group cursor-pointer">
                <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 shadow-xl transition-transform-smooth animate-jiggle">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1200ms] cubic-bezier(0.33, 1, 0.68, 1) scale-100 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-heading bg-white text-black px-2 py-1 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="font-heading text-xs text-foudre-pink uppercase tracking-widest mb-1">{project.category}</p>
                <h3 className="font-heading text-2xl text-foudre-green">{project.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Foudre Section (Identical replication as requested) */}
      <FoudreSection />

      {/* 6. Contact Form */}
      <ContactForm />

      {/* 7. FAQ Section (As per reference image) */}
      <FAQSection />

      {/* 8. Footer */}
      <footer className="bg-foudre-green py-24 px-6 text-white overflow-hidden relative">
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-md">
              <div className="font-heading text-4xl mb-6 text-white">AYEEDIGITAL</div>
              <p className="font-text text-lg text-white/60">
                Look at you, scrolling all the way down — true marketing nerd. Don’t worry, we’re nerds too. Like what you see? Hit the form above and let’s make something amazing.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <p className="font-heading text-xs text-foudre-pink uppercase tracking-widest">VISIT</p>
                <ul className="space-y-2 font-text text-white/80">
                  <li><a href="#" className="hover:text-foudre-pink transition-colors">Work</a></li>
                  <li><a href="#" className="hover:text-foudre-pink transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-foudre-pink transition-colors">Contact</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="font-heading text-xs text-foudre-pink uppercase tracking-widest">CONNECT</p>
                <ul className="space-y-2 font-text text-white/80">
                  <li><a href="#" className="hover:text-foudre-pink transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-foudre-pink transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-foudre-pink transition-colors">TikTok</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="font-text text-sm text-white/40">© 2025 AYEEDIGITAL. All rights reserved.</p>
            <div className="flex gap-8 font-text text-sm text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            </div>
          </div>
        </div>

        {/* Large BG Text */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 font-body text-[30vw] text-white/5 whitespace-nowrap pointer-events-none select-none uppercase">
          AYEE
        </div>
      </footer>
    </div>
  );
};

export default App;
