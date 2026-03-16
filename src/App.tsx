/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Cpu, 
  Zap, 
  Globe, 
  Code2, 
  Terminal, 
  Layers, 
  ChevronRight,
  Sparkles,
  Search,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const GridBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-40" />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-bg/50 to-brand-bg" />
    
    {/* Animated Beam */}
    <motion.div 
      animate={{ 
        top: ['-10%', '110%'],
        opacity: [0, 0.5, 0]
      }}
      transition={{ 
        duration: 8, 
        repeat: Infinity, 
        ease: "linear" 
      }}
      className="absolute left-1/4 w-[1px] h-40 bg-gradient-to-b from-transparent via-brand-accent to-transparent"
    />
    <motion.div 
      animate={{ 
        top: ['110%', '-10%'],
        opacity: [0, 0.3, 0]
      }}
      transition={{ 
        duration: 12, 
        repeat: Infinity, 
        ease: "linear",
        delay: 2
      }}
      className="absolute right-1/3 w-[1px] h-60 bg-gradient-to-b from-transparent via-brand-accent to-transparent"
    />
  </div>
);

const ParticleDrift = () => {
  const particles = Array.from({ length: 20 });
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            opacity: Math.random() * 0.5
          }}
          animate={{ 
            y: [null, '-=100', '+=100'],
            x: [null, '+=50', '-=50'],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ 
            duration: 10 + Math.random() * 20, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute w-1 h-1 bg-brand-accent rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 bg-brand-bg/80 backdrop-blur-md border-b border-black/5' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-ink flex items-center justify-center rounded-lg">
            <Layers className="text-brand-accent w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tighter uppercase">ScaleAI</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['Product', 'Platform', 'Developer', 'Resources', 'Research', 'Customers', 'Pricing'].map((item) => (
            <a key={item} href="#" className="hover:text-brand-accent transition-colors flex items-center gap-1">
              {item} {['Product', 'Platform', 'Developer', 'Resources'].includes(item) && <ChevronRight className="w-3 h-3 rotate-90" />}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-medium hover:opacity-70 transition-opacity">LOG IN</button>
          <button className="bg-brand-ink text-white px-5 py-2 text-xs font-bold rounded-sm hover:bg-brand-accent hover:text-black transition-all duration-300 border-beam">
            GET STARTED
          </button>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-bg border-b border-black/5 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {['Product', 'Platform', 'Developer', 'Resources', 'Research', 'Customers', 'Pricing'].map((item) => (
                <a key={item} href="#" className="text-lg font-medium py-2 border-b border-black/5">{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-bold mb-6">
            <Sparkles className="w-3 h-3" />
            <span>AI-POWERED SCALE SYSTEMS</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
            Reach is <br />
            <span className="text-brand-ink/40 italic font-serif">everything</span>
          </h1>
          
          <p className="text-xl text-brand-ink/70 max-w-lg mb-10 leading-relaxed">
            The fastest way for engineers to scale their influence. Proven AI systems, 
            seamless developer workflows, and high-impact reach. Powered by the ScaleAI Stack.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="group bg-brand-ink text-white px-8 py-4 rounded-sm font-bold flex items-center gap-2 hover:bg-brand-accent hover:text-black transition-all duration-300">
              GET STARTED <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border border-black/10 px-8 py-4 rounded-sm font-bold flex items-center gap-2 hover:bg-black/5 transition-all duration-300">
              TALK TO AN ENGINEER <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* Abstract Visual Representation */}
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 border border-black/5 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-10 border border-dashed border-black/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-48 h-48 bg-brand-accent/20 rounded-3xl backdrop-blur-xl border border-brand-accent/30 flex items-center justify-center relative z-10"
              >
                <Layers className="w-20 h-20 text-brand-ink" />
                
                {/* Floating Widgets */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-10 -right-10 bg-white p-4 rounded-xl shadow-xl border border-black/5 flex items-center gap-3"
                >
                  <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <Globe className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="text-[10px] font-bold">GLOBAL REACH</div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-8 -left-12 bg-white p-4 rounded-xl shadow-xl border border-black/5 flex items-center gap-3"
                >
                  <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="text-[10px] font-bold">AI INFERENCE</div>
                </motion.div>
              </motion.div>
            </div>
            
            {/* Dotted lines connecting elements */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] dotted-line-x opacity-20" />
            <div className="absolute top-0 left-1/2 w-[1px] h-full dotted-line-y opacity-20" />
          </div>
        </motion.div>
      </div>
      
      {/* Logo Cloud - Proof Part 1 */}
      <div className="mt-32 pt-12 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center gap-8 opacity-40 grayscale">
            {['ABRIDGE', 'CLAY', 'CURSOR', 'DECAGON', 'DESCRIPT', 'REPLICATE'].map((logo) => (
              <span key={logo} className="text-xl font-black tracking-tighter">{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5 }}
    className="group p-8 glass-card hover:bg-white/60 transition-all duration-300"
  >
    <div className="w-12 h-12 bg-brand-ink text-brand-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold mb-4 tracking-tight">{title}</h3>
    <p className="text-brand-ink/60 leading-relaxed text-sm">
      {description}
    </p>
    <div className="mt-6 flex items-center gap-2 text-xs font-bold text-brand-ink/40 group-hover:text-brand-accent transition-colors">
      LEARN MORE <ChevronRight className="w-3 h-3" />
    </div>
  </motion.div>
);

const ValueProposition = () => {
  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            Engineered for <br />
            <span className="text-brand-accent">Exponential Growth</span>
          </h2>
          <p className="text-brand-ink/60 max-w-xl">
            We don't just build bots. We build systems that understand your code, 
            your audience, and your potential.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Terminal}
            title="Developer-First AI"
            description="Our systems integrate directly with your existing stack. No context switching, just pure scaling power."
            delay={0.1}
          />
          <FeatureCard 
            icon={Globe}
            title="Global Distribution"
            description="Leverage AI to translate, adapt, and distribute your technical content across every major platform automatically."
            delay={0.2}
          />
          <FeatureCard 
            icon={Code2}
            title="Reach Analytics"
            description="Deep insights into how your reach is growing. Real-time data on engagement, conversion, and impact."
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ name, role, content, image }: { name: string, role: string, content: string, image: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="bg-white p-8 rounded-2xl border border-black/5 shadow-sm flex flex-col gap-6"
  >
    <div className="flex items-center gap-4">
      <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover grayscale" referrerPolicy="no-referrer" />
      <div>
        <h4 className="font-bold text-sm">{name}</h4>
        <p className="text-xs text-brand-ink/50">{role}</p>
      </div>
    </div>
    <p className="text-brand-ink/70 italic text-sm leading-relaxed">
      "{content}"
    </p>
    <a href="#" className="text-xs font-bold underline underline-offset-4 hover:text-brand-accent transition-colors">Read case study</a>
  </motion.div>
);

const Proof = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Soft Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            Focus on profit, <br />
            <span className="text-brand-ink/40">we'll handle the rest</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <TestimonialCard 
            name="Mohamed Elzakey"
            role="Tirhal, Sudan"
            content="We are getting more than technology. The team is eager to listen and understand our needs. We've recently spent two days at Onde office discussing opportunities and ideas."
            image="https://picsum.photos/seed/user1/100/100"
          />
          <TestimonialCard 
            name="Bader Alarjani"
            role="Kaiian, Saudi Arabia"
            content="Why we are market leaders? Smart business strategy, reliable technology, and strong marketing. We've got everything we needed: the platform which is easy to use."
            image="https://picsum.photos/seed/user2/100/100"
          />
          <TestimonialCard 
            name="Harith Otaxi"
            role="Otaxi, Oman"
            content="With Onde, we found a reliable technology and strong marketing. The team is always ready to help and provide the best solutions for our business growth."
            image="https://picsum.photos/seed/user3/100/100"
          />
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-4xl mx-auto text-center glass-card p-12 md:p-20 relative overflow-hidden">
        {/* Grid Shimmer Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute inset-0 grid-pattern" />
          <motion.div 
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-brand-accent to-transparent"
          />
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">
            Ready to scale your <br />
            <span className="text-brand-accent">engineering reach?</span>
          </h2>
          <p className="text-brand-ink/60 mb-12 max-w-lg mx-auto leading-relaxed">
            Join the next generation of software engineers who are using AI to 
            amplify their impact and build global influence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-brand-ink text-white px-10 py-5 rounded-sm font-bold hover:bg-brand-accent hover:text-black transition-all duration-300 shadow-xl">
              GET STARTED NOW
            </button>
            <button className="w-full sm:w-auto border border-black/10 px-10 py-5 rounded-sm font-bold hover:bg-black/5 transition-all duration-300">
              BOOK A DEMO
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const RevenueCalculator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    leadValue: '',
    subscribers: '',
    emailsPerWeek: ''
  });
  const [result, setResult] = useState<number | null>(null);

  const calculateLoss = () => {
    const leadValue = parseFloat(formData.leadValue) || 0;
    const subscribers = parseFloat(formData.subscribers) || 0;
    const emailsPerWeek = parseFloat(formData.emailsPerWeek) || 0;

    // Conservative formula: 
    // Potential monthly revenue = subscribers * 0.02 (click rate) * 0.05 (conv rate) * leadValue
    // Loss = Potential * (1 - (emailsPerWeek / 4))
    const potential = subscribers * 0.02 * 0.05 * leadValue;
    const lossFactor = Math.max(0, 1 - (emailsPerWeek / 4));
    const monthlyLoss = potential * lossFactor;
    
    setResult(monthlyLoss);
    setStep(3);
  };

  return (
    <section className="py-32 px-6 relative border-t border-black/5 bg-black/[0.02]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
            The Cost of <span className="text-red-500">Silence</span>
          </h2>
          <p className="text-brand-ink/60">
            Find out how much revenue your agency is losing every month by not having automated email systems.
          </p>
        </div>

        <div className="glass-card p-8 md:p-12 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent outline-none transition-colors font-medium"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@agency.com"
                      className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent outline-none transition-colors font-medium"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Phone Number (Optional)</label>
                  <input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent outline-none transition-colors font-medium"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <button 
                  onClick={() => setStep(2)}
                  disabled={!formData.name || !formData.email}
                  className="w-full bg-brand-ink text-white py-4 rounded-sm font-bold hover:bg-brand-accent hover:text-black transition-all duration-300 disabled:opacity-30"
                >
                  NEXT STEP
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Average Value per Lead ($)</label>
                  <input 
                    type="number" 
                    placeholder="5000"
                    className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent outline-none transition-colors font-medium"
                    value={formData.leadValue}
                    onChange={(e) => setFormData({...formData, leadValue: e.target.value})}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Email Subscribers</label>
                    <input 
                      type="number" 
                      placeholder="1200"
                      className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent outline-none transition-colors font-medium"
                      value={formData.subscribers}
                      onChange={(e) => setFormData({...formData, subscribers: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Emails Sent Per Week</label>
                    <input 
                      type="number" 
                      placeholder="0"
                      className="w-full bg-transparent border-b border-black/10 py-3 focus:border-brand-accent outline-none transition-colors font-medium"
                      value={formData.emailsPerWeek}
                      onChange={(e) => setFormData({...formData, emailsPerWeek: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setStep(1)}
                    className="flex-1 border border-black/10 py-4 rounded-sm font-bold hover:bg-black/5 transition-all"
                  >
                    BACK
                  </button>
                  <button 
                    onClick={calculateLoss}
                    disabled={!formData.leadValue || !formData.subscribers}
                    className="flex-[2] bg-brand-ink text-white py-4 rounded-sm font-bold hover:bg-brand-accent hover:text-black transition-all duration-300 disabled:opacity-30"
                  >
                    CALCULATE LOSS
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/10 text-red-500 mb-4">
                  <Zap className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-ink/60 uppercase tracking-widest mb-2">Estimated Monthly Revenue Loss</h3>
                  <div className="text-6xl md:text-8xl font-black tracking-tighter text-red-500">
                    ${result?.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                  </div>
                </div>
                <p className="text-brand-ink/60 max-w-md mx-auto">
                  By not having automated email systems, you are leaving significant revenue on the table every single month. Let's fix that.
                </p>
                <button 
                  onClick={() => {
                    setStep(1);
                    setResult(null);
                  }}
                  className="bg-brand-ink text-white px-8 py-4 rounded-sm font-bold hover:bg-brand-accent hover:text-black transition-all"
                >
                  START OVER
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-6 border-t border-black/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-brand-ink flex items-center justify-center rounded-md">
          <Layers className="text-brand-accent w-4 h-4" />
        </div>
        <span className="font-bold tracking-tighter uppercase text-sm">ScaleAI</span>
      </div>
      
      <div className="flex gap-8 text-xs font-medium text-brand-ink/50">
        <a href="#" className="hover:text-brand-ink transition-colors">PRIVACY POLICY</a>
        <a href="#" className="hover:text-brand-ink transition-colors">TERMS OF SERVICE</a>
        <a href="#" className="hover:text-brand-ink transition-colors">COOKIE POLICY</a>
      </div>

      <div className="text-[10px] font-mono text-brand-ink/30">
        © 2026 SCALEAI AGENCY. ALL RIGHTS RESERVED.
      </div>
    </div>
  </footer>
);

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-brand-accent selection:text-black">
      {/* Custom Cursor Proximity Effect */}
      <motion.div 
        className="fixed w-64 h-64 bg-brand-accent/5 rounded-full blur-[80px] pointer-events-none z-50"
        animate={{ 
          x: mousePos.x - 128, 
          y: mousePos.y - 128 
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
      />

      <GridBackground />
      <ParticleDrift />
      
      <Navbar />
      
      <main>
        <Hero />
        <ValueProposition />
        <Proof />
        <RevenueCalculator />
        <CTA />
      </main>
      
      <Footer />
    </div>
  );
}
