
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert("Thank you! We've received your inquiry and will be in touch shortly.");
  };

  // Using established theme colors: Green (#00522d) and Pink (#db3c8a)
  const inputClasses = "w-full bg-[#f8f8f8] border border-[#00522d]/10 rounded-[20px] px-6 py-4 font-text text-lg focus:outline-none focus:border-[#db3c8a] transition-all placeholder:text-[#00522d]/30 text-[#00522d] hover:border-[#00522d]/30";

  return (
    <section id="contact" className="py-24 px-6 bg-[#fff8f6]">
      {/* Container restricted to max-w-4xl to ensure whitespace on either side */}
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          {/* font-body is Bebas Neue. whitespace-nowrap ensures it stays on one line. */}
          <h2 className="font-body text-[38px] sm:text-[60px] md:text-[80px] lg:text-[98px] text-[#db3c8a] leading-none uppercase tracking-tighter mb-4 whitespace-nowrap">
            ALRIGHT, LET'S DO THIS THING
          </h2>
          {/* font-heading is Space Grotesk (Clash Grotesk replacement) */}
          <p className="font-heading text-xl md:text-2xl text-[#00522d] tracking-tight max-w-2xl mx-auto">
            Fill out the form below and let's start building something extraordinary together.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Name, Email, Phone */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <input
                type="text"
                placeholder="Name"
                className={inputClasses}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                className={inputClasses}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Phone Number"
                className={inputClasses}
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          {/* Row 2: Company, Budget */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <input
                type="text"
                placeholder="Company"
                className={inputClasses}
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
              />
            </div>
            <div className="relative">
              <select
                className={`${inputClasses} appearance-none cursor-pointer pr-12`}
                value={formData.budget}
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
                required
              >
                <option value="" disabled>Estimated Campaign Budget</option>
                <option value="5k-10k">$5k - $10k</option>
                <option value="10k-25k">$10k - $25k</option>
                <option value="25k-50k">$25k - $50k</option>
                <option value="50k+">$50k+</option>
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-[#00522d] opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Row 3: Message */}
          <div>
            <textarea
              rows={5}
              placeholder="Drop us a message!"
              className={`${inputClasses} resize-none`}
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="pt-8 flex justify-center">
            <button
              type="submit"
              className="bg-[#00522d] text-white px-16 py-6 font-heading text-xl uppercase tracking-widest hover:bg-[#db3c8a] transition-all duration-500 shadow-xl rounded-full hover:-translate-y-1"
            >
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
