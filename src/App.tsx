import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Terminal, Code, Brain, Lightbulb, 
  ArrowRight, CheckCircle, Mail, Phone, MapPin, 
  Settings, Save, RefreshCw, Layers, Cpu, BarChart3
} from 'lucide-react';

// --- Types ---
interface Content {
  [key: string]: string;
}

interface CaseStudy {
  id: string;
  title: string;
  type: string;
  description: string;
  content: string;
  icon: string;
  features: string[];
  architecture?: string;
  ai_engine?: string;
  metrics?: { label: string, value: string }[];
}

// --- Constants ---
const SEED_DATA: Content = {
  "hero_title": "Engineering the Future of Intelligence",
  "hero_subtitle": "Kortek blends elite software craftsmanship with sophisticated AI design to build the technological backbone of industry leaders.",
  "hero_cta_primary": "Work With Us",
  "hero_cta_secondary": "View Solutions",
  "services_title": "Strategic Infrastructure.",
  "services_subtitle": "We architect resilient systems that scale with your vision, integrating bleeding-edge AI to automate complexity.",
  "method_title": "The Kortek Method",
  "method_subtitle": "A sophisticated framework for delivering high-performance technical solutions through rigorous architectural synthesis.",
  "cta_title": "Ready to Build?",
  "cta_description": "Currently accepting selective partnerships for Q3-Q4 2024. Let's discuss your technical roadmap.",
  "social_proof_brands": "VOLT.AI, NEURO_SYS, PRISM.CO, AETHER, QUANTUM",
  "agentic_title": "Agentic Autonomy",
  "agentic_subtitle": "The next evolution of business efficiency.",
  "agentic_description": "We architect autonomous agentic workflows that reason, plan, and execute complex tasks. By integrating these systems into your business, we eliminate bottlenecks and create self-optimizing operations that scale without linear headcount growth."
};

// --- Components ---

const Header = ({ page, navigateTo }: { page: string, navigateTo: (p: string, s?: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const handleNav = (e: React.MouseEvent | React.TouchEvent, p: string, s?: string) => {
    e.preventDefault();
    navigateTo(p, s);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 px-6 py-6 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center font-bold tracking-tighter text-xl cursor-pointer" onClick={(e) => handleNav(e, 'home')}>
            KORTEK<span className="text-ethereal-blue">.</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-medium tracking-widest uppercase opacity-70">
            <a href="/" onClick={(e) => handleNav(e, 'home')} className={`hover:opacity-100 transition-opacity ${page === 'home' ? 'opacity-100 text-ethereal-blue' : ''}`}>HOME</a>
            <a href="/solutions" onClick={(e) => handleNav(e, 'solutions')} className={`hover:opacity-100 transition-opacity ${page === 'solutions' ? 'opacity-100 text-ethereal-blue' : ''}`}>SOLUTIONS</a>
            <a href="#services" onClick={(e) => handleNav(e, 'home', 'services')} className="hover:opacity-100 transition-opacity uppercase">Services</a>
            <a href="#contact" onClick={(e) => handleNav(e, 'home', 'contact')} className="hover:opacity-100 transition-opacity uppercase">Contact</a>
          </div>

          <div className="flex items-center space-x-4">
            <a href="#contact" onClick={(e) => handleNav(e, 'home', 'contact')} className="hidden sm:block px-6 py-2 border border-white/20 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300">
              Work With Us
            </a>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-white z-50 relative"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-black md:hidden flex flex-col justify-center items-center"
          >
            <div className="flex flex-col space-y-8 text-center text-2xl font-medium tracking-widest uppercase">
              <a href="/" onClick={(e) => handleNav(e, 'home')} className="hover:text-ethereal-blue transition-colors">HOME</a>
              <a href="/solutions" onClick={(e) => handleNav(e, 'solutions')} className="hover:text-ethereal-blue transition-colors">SOLUTIONS</a>
              <a href="#services" onClick={(e) => handleNav(e, 'home', 'services')} className="hover:text-ethereal-blue transition-colors">Services</a>
              <a href="#method" onClick={(e) => handleNav(e, 'home', 'method')} className="hover:text-ethereal-blue transition-colors">Method</a>
              <a href="#contact" onClick={(e) => handleNav(e, 'home', 'contact')} className="hover:text-ethereal-blue transition-colors">Contact</a>
              <a href="#contact" onClick={(e) => handleNav(e, 'home', 'contact')} className="inline-block px-10 py-4 border border-white/20 text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 mt-4">
                Work With Us
              </a>
            </div>
            
            {/* Decorative background elements for mobile menu */}
            <div className="absolute bottom-10 left-10 opacity-10 pointer-events-none">
              <div className="text-8xl font-black tracking-tighter">KORTEK</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = ({ content, navigateTo }: { content: Content, navigateTo: (p: string, s?: string) => void }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-mesh">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block mb-4 px-4 py-1 border border-ethereal-blue/30 rounded-full bg-ethereal-blue/5 text-[10px] uppercase tracking-[0.4em] text-ethereal-blue"
        >
          Next Gen Software Architecture
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-8xl font-bold mb-8 leading-[1.1] tracking-tight"
        >
          Engineering the <br/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-ethereal-blue via-white to-ethereal-teal glow-text">
            Future of Intelligence
          </span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/50 mb-12 font-light leading-relaxed"
        >
          {content.hero_subtitle}
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a 
            href="#contact" 
            onClick={(e) => { e.preventDefault(); navigateTo('home', 'contact'); }}
            className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-ethereal-blue hover:text-white transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          >
            {content.hero_cta_primary}
          </a>
          <a 
            href="#services" 
            onClick={(e) => { e.preventDefault(); navigateTo('home', 'services'); }}
            className="text-xs font-bold uppercase tracking-widest flex items-center group"
          >
            {content.hero_cta_secondary}
            <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-obsidian to-transparent"></div>
    </section>
  );
};

const Services = ({ content }: { content: Content }) => {
  const services = [
    {
      icon: <Layers className="w-12 h-12" />,
      title: "Software Architecture",
      desc: "Building robust, distributed systems that prioritize security, latency, and infinite scalability.",
      color: "text-ethereal-blue"
    },
    {
      icon: <Cpu className="w-12 h-12" />,
      title: "AI Integration",
      desc: "Deploying LLMs and custom machine learning pipelines to transform raw data into predictive power.",
      color: "text-ethereal-teal"
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Product Strategy",
      desc: "Bridging the gap between technical possibility and business value through rigorous discovery.",
      color: "text-white"
    }
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-ethereal-teal mb-4">Core Competencies</h2>
            <p className="text-3xl md:text-5xl font-medium">{content.services_title}</p>
          </div>
          <p className="max-w-md text-white/40 text-sm mt-6 md:mt-0 font-light">
            {content.services_subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card p-10 group hover:border-white/20 transition-all duration-500"
            >
              <div className={`mb-8 ${s.color} opacity-80 group-hover:scale-110 transition-transform duration-500`}>
                {s.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed font-light">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Method = ({ content }: { content: Content }) => {
  const steps = [
    { num: "01", title: "Discovery", desc: "Deep-dive into existing stacks and business objectives to identify high-impact leverage points." },
    { num: "02", title: "Synthesis", desc: "Rapid prototyping and architectural design, ensuring every line of code serves a purpose.", highlight: true },
    { num: "03", title: "Deployment", desc: "Hardened, secure rollout followed by continuous optimization and AI model refinement." }
  ];

  return (
    <section id="method" className="py-24 bg-obsidian border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-white/30 mb-4">Our Framework</h2>
          <p className="text-4xl md:text-6xl font-bold">{content.method_title}</p>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-full glass-card flex items-center justify-center text-xl font-bold mb-8 relative z-10 ${step.highlight ? 'border-ethereal-blue/30 shadow-[0_0_20px_rgba(0,210,255,0.1)]' : ''}`}>
                  {step.num}
                </div>
                <h4 className="text-xl font-bold mb-4 uppercase tracking-widest">{step.title}</h4>
                <p className="text-white/40 text-sm font-light leading-loose max-w-xs">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = ({ content, navigateTo }: { content: Content, navigateTo: (p: string, s?: string) => void }) => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ethereal-blue/5 to-transparent"></div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto glass-card p-12 md:p-20 border-white/5">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">{content.cta_title}</h2>
          <p className="text-lg text-white/50 mb-12 font-light">
            {content.cta_description}
          </p>
          
          <div className="mt-12 max-w-2xl mx-auto">
            <div className="p-12 border border-dashed border-white/10 rounded-2xl bg-white/5">
              <p className="text-white/30 text-xs uppercase tracking-[0.3em] mb-8">Plugin Integration Zone</p>
              <div className="space-y-6 text-left">
                <div className="h-12 bg-white/5 rounded border border-white/10"></div>
                <div className="h-12 bg-white/5 rounded border border-white/10"></div>
                <div className="h-32 bg-white/5 rounded border border-white/10"></div>
                <a 
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); navigateTo('home', 'contact'); }}
                  className="group relative block w-full py-6 bg-white text-black text-center font-bold uppercase tracking-[0.2em] text-xs overflow-hidden transition-all duration-300"
                >
                  <span className="relative z-10">Initiate Brief</span>
                  <div className="absolute inset-0 bg-ethereal-teal translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ navigateTo }: { navigateTo: (p: string, s?: string) => void }) => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    { name: "Solutions", action: () => navigateTo('solutions') },
    { name: "Services", action: () => navigateTo('home', 'services') },
    { name: "Method", action: () => navigateTo('home', 'method') },
    { name: "Contact", action: () => navigateTo('home', 'contact') }
  ];

  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-6 h-6 bg-white/10 rotate-45 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rotate-45"></div>
            </div>
            <span className="text-xl font-bold tracking-tighter">KORTEK</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-[10px] uppercase tracking-widest text-white/40">
            {footerLinks.map((link, i) => (
              <a 
                key={i} 
                href={link.name === 'Solutions' ? '/solutions' : `#${link.name.toLowerCase()}`}
                onClick={(e) => { e.preventDefault(); link.action(); }} 
                className="hover:text-white transition-colors uppercase"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="text-[10px] uppercase tracking-widest text-white/20">
            © {currentYear} Kortek Systems. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

const Agentic = ({ content, navigateTo }: { content: Content, navigateTo: (p: string, s?: string) => void }) => {
  return (
    <section className="py-32 relative overflow-hidden bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-[10px] uppercase tracking-[0.5em] text-ethereal-blue mb-6 font-bold">
              {content.agentic_subtitle}
            </h3>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              {content.agentic_title}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-ethereal-blue to-ethereal-teal mb-10"></div>
            <p className="text-xl text-white/60 font-light leading-relaxed mb-12">
              {content.agentic_description}
            </p>
            <div 
              onClick={() => navigateTo('solutions')}
              className="flex items-center gap-4 text-ethereal-teal font-bold tracking-widest text-xs uppercase group cursor-pointer"
            >
              <a href="/solutions" onClick={(e) => { e.preventDefault(); navigateTo('solutions'); }}>Explore Agentic Systems</a>
              <div className="w-8 h-[1px] bg-ethereal-teal group-hover:w-12 transition-all duration-300"></div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div 
              className="aspect-square glass-card border-white/5 relative overflow-hidden group rounded-3xl bg-[#1a0b2e] cursor-crosshair"
              onMouseMove={(e) => {
                const now = Date.now();
                if (now - (window as any).lastStarTime < 50) return;
                (window as any).lastStarTime = now;

                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const star = document.createElement('div');
                star.className = 'shooting-star animate-shooting-star';
                star.style.left = `${x}px`;
                star.style.top = `${y}px`;
                e.currentTarget.appendChild(star);
                setTimeout(() => star.remove(), 1000);
              }}
            >
              {/* Starfield */}
              <div className="absolute inset-0">
                {[...Array(60)].map((_, i) => (
                  <div 
                    key={i} 
                    className="star"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      width: `${Math.random() * 2 + 1}px`,
                      height: `${Math.random() * 2 + 1}px`,
                      animationDelay: `${Math.random() * 5}s`,
                      animationDuration: `${2 + Math.random() * 3}s`
                    }}
                  />
                ))}
              </div>

              {/* Vaporwave Sun */}
              <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-gradient-to-b from-[#fff176] via-[#ffb74d] to-[#f06292] shadow-[0_0_100px_rgba(255,183,77,0.2)]">
                <div className="absolute inset-x-0 bottom-0 h-1/2 flex flex-col justify-between py-2">
                  {[...Array(10)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-full bg-[#1a0b2e]" 
                      style={{ height: `${1 + i * 1.2}px`, opacity: 0.8 }}
                    />
                  ))}
                </div>
              </div>

              {/* Rugged Mountains (Wireframe) */}
              <div className="absolute inset-0 flex items-end justify-center pb-[30%] pointer-events-none">
                <svg className="w-full h-1/2 text-[#00d2ff] opacity-90" viewBox="0 0 1000 400" preserveAspectRatio="none">
                  <path 
                    d="M0,400 L180,120 L350,320 L500,80 L650,320 L820,120 L1000,400 Z" 
                    fill="#1a0b2e" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  />
                  {/* Wireframe details */}
                  <path d="M0,400 L180,120 M180,120 L350,320 M350,320 L500,80 M500,80 L650,320 M650,320 L820,120 M820,120 L1000,400" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                  <path d="M90,260 L265,220 M265,220 L425,200 M425,200 L575,200 M575,200 L735,220 M735,220 L910,260" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
                </svg>
              </div>

              {/* Purple Grid Floor */}
              <div className="absolute inset-x-0 bottom-0 h-[35%] overflow-hidden pointer-events-none">
                <div 
                  className="w-full h-full vapor-grid-purple"
                  style={{
                    transform: 'perspective(150px) rotateX(65deg)',
                    transformOrigin: 'top'
                  }}
                ></div>
              </div>

              {/* Subtle Agentic Text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30">
                <h3 className="text-5xl font-bold tracking-[0.4em] text-white/5 uppercase italic">
                  AGENTIC
                </h3>
              </div>

              {/* Scanline Effect */}
              <div className="absolute inset-0 pointer-events-none z-40 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.05)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%]"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = ({ content }: { content: Content }) => {
  const brands = (content.social_proof_brands || "VOLT.AI, NEURO_SYS, PRISM.CO, AETHER, QUANTUM").split(',').map(b => b.trim());
  
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <p className="text-center text-[10px] uppercase tracking-[0.4em] text-white/30 mb-12">Powering Next-Gen Enterprises</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
          {brands.map((brand, i) => (
            <span key={i} className="text-2xl font-bold tracking-tighter">{brand}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const SolutionsPage = ({ content, navigateTo, onUpdate }: { content: Content, navigateTo: (p: string, s?: string) => void, onUpdate?: () => void }) => {
  const [activePortfolio, setActivePortfolio] = useState<CaseStudy | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newCase, setNewCase] = useState<Partial<CaseStudy>>({
    title: '',
    type: 'Case Study',
    description: '',
    content: '',
    icon: 'Layers',
    features: []
  });

  const caseStudies: CaseStudy[] = content.case_studies ? JSON.parse(content.case_studies) : [];

  const handleAdd = async () => {
    if (!newCase.title || !newCase.description) return;
    
    const updated = [...caseStudies, { ...newCase, id: Date.now().toString() } as CaseStudy];
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'case_studies', value: JSON.stringify(updated) })
      });
      if (res.ok) {
        setIsAdding(false);
        setNewCase({ title: '', type: 'Case Study', description: '', content: '', icon: 'Layers', features: [] });
        if (onUpdate) onUpdate();
      }
    } catch (err) {
      console.error("Failed to add case study", err);
    }
  };

  const handleDelete = async (id: string) => {
    const updated = caseStudies.filter(c => c.id !== id);
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'case_studies', value: JSON.stringify(updated) })
      });
      if (res.ok && onUpdate) onUpdate();
    } catch (err) {
      console.error("Failed to delete case study", err);
    }
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'Layers': return <Layers className="w-8 h-8" />;
      case 'Cpu': return <Cpu className="w-8 h-8" />;
      case 'Brain': return <Brain className="w-8 h-8" />;
      case 'Terminal': return <Terminal className="w-8 h-8" />;
      default: return <Code className="w-8 h-8" />;
    }
  };

  if (activePortfolio) {
    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="pt-32 pb-24 min-h-screen"
      >
        <div className="container mx-auto px-6">
          <button 
            onClick={() => setActivePortfolio(null)}
            className="flex items-center text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white mb-12 transition-colors"
          >
            <ArrowRight className="w-4 h-4 rotate-180 mr-2" /> Back to Solutions
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div className="inline-block mb-6 px-4 py-1 border border-ethereal-blue/30 rounded-full bg-ethereal-blue/5 text-[10px] uppercase tracking-[0.4em] text-ethereal-blue">
                {activePortfolio.type}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-10 leading-tight">
                {activePortfolio.title}
              </h1>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl text-white/60 font-light leading-relaxed mb-8">
                  {activePortfolio.content}
                </p>
                <div className="h-px w-full bg-white/10 my-12" />
                <h3 className="text-2xl font-bold mb-6">Technical Implementation</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className="p-8 glass-card border-white/5">
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-4 text-ethereal-blue">Architecture</h4>
                    <p className="text-sm text-white/40 font-light leading-relaxed">
                      {activePortfolio.architecture || "Distributed microservices architecture utilizing event-driven synchronization for sub-millisecond latency."}
                    </p>
                  </div>
                  <div className="p-8 glass-card border-white/5">
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-4 text-ethereal-teal">AI Engine</h4>
                    <p className="text-sm text-white/40 font-light leading-relaxed">
                      {activePortfolio.ai_engine || "Custom-tuned transformer models optimized for domain-specific reasoning and autonomous decision making."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="glass-card p-8 border-white/5">
                <h3 className="text-lg font-bold mb-6">Key Metrics</h3>
                <div className="space-y-6">
                  {(activePortfolio.metrics || [
                    { label: "Efficiency Gain", value: "42%" },
                    { label: "Avg. Response Time", value: "1.2s" },
                    { label: "System Uptime", value: "99.99%" }
                  ]).map((m, i) => (
                    <div key={i}>
                      <div className={`text-3xl font-bold ${i === 0 ? 'text-ethereal-blue' : i === 1 ? 'text-ethereal-teal' : 'text-white'}`}>{m.value}</div>
                      <div className="text-[10px] uppercase tracking-widest text-white/30 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="glass-card p-8 border-ethereal-blue/20 bg-ethereal-blue/5">
                <h3 className="text-lg font-bold mb-4">Request Access</h3>
                <p className="text-sm text-white/50 mb-6 font-light">
                  Interested in deploying this framework? Schedule a technical deep-dive with our architects.
                </p>
                <a 
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); navigateTo('home', 'contact'); }}
                  className="block text-center w-full py-4 bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:bg-ethereal-blue hover:text-white transition-all duration-300"
                >
                  Book Briefing
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 min-h-screen"
    >
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight"
          >
            Architecting <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-ethereal-blue to-ethereal-teal glow-text">Industry Solutions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl text-xl text-white/50 font-light leading-relaxed"
          >
            We don't just build software; we engineer competitive advantages. Explore our specialized frameworks for autonomous operations and intelligent infrastructure.
          </motion.p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {caseStudies.map((study, idx) => (
            <motion.div 
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + (idx * 0.1) }}
              className="glass-card p-12 border-white/5 group hover:border-ethereal-blue/30 transition-all duration-500 relative"
            >
              <button 
                onClick={() => handleDelete(study.id)}
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-40 hover:opacity-100 transition-opacity text-white/50 hover:text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-16 h-16 bg-ethereal-blue/10 rounded-2xl flex items-center justify-center text-ethereal-blue mb-8 group-hover:scale-110 transition-transform">
                {getIcon(study.icon)}
              </div>
              <h3 className="text-2xl font-bold mb-4">{study.title}</h3>
              <p className="text-white/40 mb-8 font-light leading-relaxed">
                {study.description}
              </p>
              <ul className="space-y-3 mb-10">
                {study.features.map((f, i) => (
                  <li key={i} className="flex items-center text-sm text-white/60">
                    <CheckCircle className="w-4 h-4 text-ethereal-blue mr-3" /> {f}
                  </li>
                ))}
              </ul>
              <div 
                onClick={() => setActivePortfolio(study)}
                className="text-xs font-bold uppercase tracking-widest text-ethereal-blue hover:text-white transition-colors cursor-pointer flex items-center"
              >
                {study.type} <ArrowRight className="ml-2 w-4 h-4" />
              </div>
            </motion.div>
          ))}

          {/* Add New Case Study Button */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 border-dashed border-white/10 flex flex-col items-center justify-center text-center group hover:border-ethereal-teal/30 transition-all duration-500 cursor-pointer"
            onClick={() => setIsAdding(true)}
          >
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-white/20 mb-6 group-hover:scale-110 group-hover:text-ethereal-teal transition-all">
              <RefreshCw className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Add New Case Study</h3>
            <p className="text-white/30 text-sm font-light">Expand your portfolio with a new technical solution.</p>
          </motion.div>
        </div>

        {/* Add Modal */}
        <AnimatePresence>
          {isAdding && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-card p-8 border-white/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold">New Case Study</h2>
                  <button onClick={() => setIsAdding(false)}><X className="w-6 h-6" /></button>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Title</label>
                    <input 
                      type="text" 
                      value={newCase.title}
                      onChange={e => setNewCase({...newCase, title: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-ethereal-blue outline-none transition-colors"
                      placeholder="e.g. Autonomous Supply Chain"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Type</label>
                      <select 
                        value={newCase.type}
                        onChange={e => setNewCase({...newCase, type: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-ethereal-blue outline-none transition-colors"
                      >
                        <option value="Case Study">Case Study</option>
                        <option value="Technical Spec">Technical Spec</option>
                        <option value="Whitepaper">Whitepaper</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Icon</label>
                      <select 
                        value={newCase.icon}
                        onChange={e => setNewCase({...newCase, icon: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-ethereal-blue outline-none transition-colors"
                      >
                        <option value="Layers">Layers</option>
                        <option value="Cpu">Cpu</option>
                        <option value="Brain">Brain</option>
                        <option value="Terminal">Terminal</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Short Description</label>
                    <textarea 
                      value={newCase.description}
                      onChange={e => setNewCase({...newCase, description: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-ethereal-blue outline-none transition-colors h-24"
                      placeholder="Brief overview for the grid view..."
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Full Content</label>
                    <textarea 
                      value={newCase.content}
                      onChange={e => setNewCase({...newCase, content: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-ethereal-blue outline-none transition-colors h-48"
                      placeholder="Detailed case study content..."
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Features (comma separated)</label>
                    <input 
                      type="text" 
                      value={newCase.features?.join(', ')}
                      onChange={e => setNewCase({...newCase, features: e.target.value.split(',').map(s => s.trim())})}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-ethereal-blue outline-none transition-colors"
                      placeholder="e.g. Real-time routing, Automated negotiation"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">Architecture Details</label>
                    <textarea 
                      value={newCase.architecture}
                      onChange={e => setNewCase({...newCase, architecture: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-ethereal-blue outline-none transition-colors h-24"
                      placeholder="Technical architecture overview..."
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">AI Engine Details</label>
                    <textarea 
                      value={newCase.ai_engine}
                      onChange={e => setNewCase({...newCase, ai_engine: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-ethereal-blue outline-none transition-colors h-24"
                      placeholder="AI/ML model details..."
                    />
                  </div>
                  
                  <button 
                    onClick={handleAdd}
                    className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-ethereal-teal transition-all mt-4"
                  >
                    Publish Case Study
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact Bridge */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 glass-card border-ethereal-blue/20 text-center"
        >
          <h2 className="text-3xl font-bold mb-6">Need a Custom Framework?</h2>
          <p className="text-white/50 mb-10 max-w-xl mx-auto font-light">
            Our engineering team specializes in building bespoke solutions for complex technical challenges.
          </p>
          <a 
            href="#contact"
            onClick={(e) => { e.preventDefault(); navigateTo('home', 'contact'); }}
            className="inline-block px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-ethereal-blue hover:text-white transition-all duration-500"
          >
            Consult With Our Architects
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [content, setContent] = useState<Content>(SEED_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState('home');
  const targetSectionRef = useRef<string | null>(null);

  useEffect(() => {
    fetchContent();
  }, []);

  useEffect(() => {
    if (page === 'home' && targetSectionRef.current) {
      const sectionId = targetSectionRef.current;
      let attempts = 0;
      const scroll = () => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          targetSectionRef.current = null;
        } else if (attempts < 30) {
          attempts++;
          setTimeout(scroll, 50);
        }
      };
      scroll();
    } else if (!targetSectionRef.current) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [page]);

  const navigateTo = (pageName: string, sectionId?: string) => {
    if (sectionId) {
      targetSectionRef.current = sectionId;
      if (page === 'home') {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          targetSectionRef.current = null;
        }
      } else {
        setPage('home');
      }
    } else {
      targetSectionRef.current = null;
      if (page === pageName) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setPage(pageName);
      }
    }
  };

  const fetchContent = async () => {
    try {
      const res = await fetch('/api/content');
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setContent(prev => ({ ...prev, ...data }));
    } catch (err) {
      console.error("Failed to fetch content, using seed data", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <RefreshCw className="w-8 h-8 text-ethereal-blue animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative">
      <Header page={page} navigateTo={navigateTo} />
      
      <main>
        <AnimatePresence mode="wait">
          {page === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero content={content} navigateTo={navigateTo} />
              <Services content={content} />
              <Method content={content} />
              <Agentic content={content} navigateTo={navigateTo} />
              <SocialProof content={content} />
              <CTA content={content} navigateTo={navigateTo} />
            </motion.div>
          ) : (
            <motion.div
              key="solutions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SolutionsPage content={content} navigateTo={navigateTo} onUpdate={fetchContent} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer navigateTo={navigateTo} />
    </div>
  );
}
