
import React from 'react';

const FoudreSection: React.FC = () => {
  return (
    <section className="relative py-24 px-6 overflow-hidden bg-foudre-green text-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Side: Bold Text */}
        <div className="lg:w-1/2 z-10">
          <h2 className="font-body text-display-body uppercase tracking-tighter leading-none mb-8">
            WE <br />
            <span className="text-foudre-pink italic">ELECTRIFY</span> <br />
            YOUR NETWORKS,
          </h2>
          <div className="max-w-md space-y-4 font-text text-lg opacity-90">
            <p>
              <strong>At AYEEDIGITAL, we are convinced that digital communication is not just about publishing a few posts on Instagram.</strong>
            </p>
            <p>
              It's a story to tell, a strategy to build, an image to embody. Our mission: to transform your social media into a powerful lever for visibility and growth, while keeping what matters most to us: people, at the heart of every project.
            </p>
          </div>
        </div>

        {/* Right Side: Overlapping Cards with Jiggle */}
        <div className="lg:w-1/2 relative h-[550px] w-full flex justify-center items-center">
          
          {/* LEFT CARD: Planning */}
          <div className="absolute transform -rotate-12 -translate-x-28 translate-y-12 w-64 h-80 rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 animate-jiggle group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=600&h=800&auto=format&fit=crop" 
              alt="Strategic Planning" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-sm uppercase tracking-widest">
              The Blueprint ⚡️
            </div>
          </div>

          {/* CENTER CARD (PROMINENT): Filming */}
          <div className="relative z-10 w-72 h-[420px] rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.4)] transition-transform duration-500 animate-jiggle border-[6px] border-white group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&h=1200&auto=format&fit=crop" 
              alt="Professional Cinematography" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-foudre-pink text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-lg whitespace-nowrap">
              STRIKING ASSETS
            </div>
          </div>

          {/* RIGHT CARD: Editing */}
          <div className="absolute transform rotate-6 translate-x-28 -translate-y-8 w-64 h-72 rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 animate-jiggle group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1551269901-5c5e14c25df7?q=80&w=600&h=800&auto=format&fit=crop" 
              alt="Professional Editing" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute top-4 right-4 bg-foudre-green/80 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg">
              Post Production
            </div>
          </div>
        </div>

      </div>

      {/* Background Decor */}
      <div className="absolute top-0 right-0 opacity-[0.03] font-body text-[350px] pointer-events-none select-none -mr-40 mt-10">
        DIGITAL
      </div>
      <div className="absolute bottom-0 left-0 opacity-[0.03] font-body text-[350px] pointer-events-none select-none -ml-40 mb-10">
        AYEE
      </div>
    </section>
  );
};

export default FoudreSection;
