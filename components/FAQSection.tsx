
import React, { useState } from 'react';

const FAQ_DATA = [
  {
    question: "What types of companies do you support?",
    answer: "We support a wide range of companies, from ambitious startups to established B2B enterprises looking to revitalize their digital presence and embrace AI-driven growth."
  },
  {
    question: "Do you work only in Montpellier or also remotely?",
    answer: "While we have roots in the creative hubs of Europe, we are a 'cloud-first' agency. We work with clients globally, leveraging seamless digital collaboration tools to deliver strike-ready results anywhere."
  },
  {
    question: "What specific services do you offer?",
    answer: "Our core services include Brand Strategy, Visual Identity, High-Performance Social Media Content, AI Adoption Strategy, and Full-Scale Digital Communication Campaigns."
  },
  {
    question: "Do you only offer social media management or also consulting/support?",
    answer: "We provide end-to-end support. This includes high-level strategic consulting, hands-on social media execution, and tailored workshops to help your team master the latest digital tools."
  },
  {
    question: "What results can be expected when working with AYEEDIGITAL?",
    answer: "Expect increased brand clarity, higher engagement rates, and a future-proofed digital ecosystem. We focus on measurable impact that translates into long-term business growth."
  },
  {
    question: "How to get a quote or start a collaboration with AYEEDIGITAL?",
    answer: "The best way is to fill out our contact form below. We'll review your details and schedule a 'discovery strike' session to see how we can best electrify your brand."
  }
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      {/* Reduced max-width and increased side padding to create larger border whitespace */}
      <div className="max-w-5xl mx-auto px-4 md:px-12">
        
        {/* Centered Header */}
        <div className="mb-16 text-center relative">
          <h2 className="font-body text-[40px] md:text-[60px] lg:text-[72px] leading-none uppercase tracking-tighter inline-block">
            <span className="text-foudre-pink">SMALL QUESTIONS,</span>{" "}
            <span className="text-foudre-pink/30">BIG ANSWERS</span>
          </h2>
          <div className="absolute -top-12 right-0 md:right-10 lg:right-20 opacity-10 hidden md:block">
            <svg width="100" height="100" viewBox="0 0 100 100">
              <path d="M10 30 Q 10 10 30 10 L 70 10 Q 90 10 90 30 L 90 60 Q 90 80 70 80 L 40 80 L 10 95 Z" fill="#db3c8a" />
            </svg>
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-0 border-t border-foudre-pink/10">
          {FAQ_DATA.map((item, index) => (
            <div key={index} className="border-b border-foudre-pink/10">
              <button
                onClick={() => toggleFAQ(index)}
                // Increased horizontal padding (px-8 md:px-16) for larger side whitespace borders
                className="w-full flex items-center justify-between py-6 md:py-10 text-left group hover:bg-foudre-light-pink/5 transition-colors px-8 md:px-16 rounded-2xl"
              >
                {/* Slightly reduced font size (text-lg md:text-2xl lg:text-3xl) for questions */}
                <span className="font-body text-lg md:text-2xl lg:text-3xl text-foudre-pink uppercase tracking-tight leading-tight max-w-[85%]">
                  {item.question}
                </span>
                
                {/* Toggle Button */}
                <div className={`flex-shrink-0 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all duration-500 ${
                  openIndex === index ? 'bg-foudre-green rotate-45' : 'bg-foudre-pink'
                }`}>
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="white" 
                    strokeWidth="4" 
                    strokeLinecap="round" 
                    className="md:w-6 md:h-6"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </div>
              </button>

              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100 mb-10' : 'max-h-0 opacity-0'
                }`}
              >
                {/* Answer padding matches the button's padding for alignment */}
                <div className="px-8 md:px-16 font-text text-lg md:text-xl text-foudre-green max-w-4xl leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
