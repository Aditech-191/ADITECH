import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Code2, 
  Smartphone, 
  Database, 
  Globe, 
  Cpu, 
  Send, 
  ChevronRight, 
  Menu, 
  X,
  Github,
  Twitter,
  Linkedin,
  Clock,
  CheckCircle2,
  Users,
  Briefcase,
  MessageSquare
} from "lucide-react";
import WhatsAppButton from "./components/WhatsAppButton";
import Logo from "./components/Logo";

// Types
interface Service {
  id: string;
  title: string;
  description: string;
  icon: any;
  details: string[];
}

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

const services: Service[] = [
  {
    id: "web",
    title: "Web Development",
    description: "Modern, responsive websites and web applications built with the latest technologies.",
    icon: Globe,
    details: ["React / Next.js", "Tailwind CSS", "Full-stack apps", "E-commerce solutions"]
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    description: "High-performance native and cross-platform mobile applications for iOS and Android.",
    icon: Smartphone,
    details: ["React Native", "Flutter", "App Store deployment", "User-centric design"]
  },
  {
    id: "systems",
    title: "System Development",
    description: "Custom enterprise software solutions tailored to your specific business needs.",
    icon: Database,
    details: ["Inventory management", "ERP systems", "CRM platforms", "Cloud integration"]
  },
  {
    id: "consulting",
    title: "IT Consulting",
    description: "Expert advice on technology strategy, digital transformation, and system architecture.",
    icon: Cpu,
    details: ["Infrastructure audit", "Tech stack selection", "Scalability planning", "Security review"]
  }
];

const projects: Project[] = [
  {
    id: "1",
    title: "EduLink Portal",
    category: "System Dev",
    image: "https://picsum.photos/seed/edulink/800/600",
    description: "A comprehensive school management system for tracking grades and attendance."
  },
  {
    id: "2",
    title: "AgroMarket App",
    category: "Mobile App",
    image: "https://picsum.photos/seed/agro/800/600",
    description: "Direct-to-consumer marketplace for local farmers to sell produce."
  },
  {
    id: "3",
    title: "Website Development",
    category: "Web App",
    image: "https://picsum.photos/seed/pulse/800/600",
    description: "Real-time data visualization dashboard for healthcare providers."
  }
];

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [orderStatus, setOrderStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [adminData, setAdminData] = useState<{messages: any[], orders: any[]}>({ messages: [], orders: [] });

  useEffect(() => {
    if (isAdmin) {
      fetch("/api/admin/data")
        .then(res => res.json())
        .then(data => setAdminData(data));
    }
  }, [isAdmin]);

  const handleOrderSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOrderStatus('sending');
    const formData = new FormData(e.currentTarget);
    const data = {
      ...Object.fromEntries(formData.entries()),
      service: selectedService?.title
    };
    
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setOrderStatus('success');
        setTimeout(() => {
          setOrderStatus('idle');
          setSelectedService(null);
        }, 3000);
      }
    } catch (err) {
      console.error(err);
      setOrderStatus('idle');
    }
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactStatus('sending');
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setContactStatus('success');
        setTimeout(() => setContactStatus('idle'), 3000);
        (e.target as HTMLFormElement).reset();
      }
    } catch (err) {
      console.error(err);
      setContactStatus('idle');
    }
  };

  if (isAdmin) return <AdminPanel onBack={() => setIsAdmin(false)} data={adminData} />;

  return (
    <div className="min-h-screen bg-brand-navy text-white selection:bg-brand-cyan selection:text-brand-navy font-sans">
      <Navbar onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} onAdminClick={() => setIsAdmin(true)} />
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-navy pt-20 px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-8 text-2xl font-medium">
              <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-32 pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-cyan text-sm font-medium mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan"></span>
                  </span>
                  Accepting new projects
                </div>
                <h1 className="text-6xl lg:text-8xl font-bold tracking-tight mb-8 leading-[0.9]">
                  Reliable <span className="text-brand-cyan italic serif">Tech.</span> <br />
                  Modern Thinking.
                </h1>
                <p className="text-xl text-zinc-400 mb-10 max-w-lg leading-relaxed">
                  ADITECH builds future-ready software solutions that help businesses scale, innovate, and lead in the digital era.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#contact" className="px-8 py-4 bg-brand-cyan text-brand-navy rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors flex items-center gap-2">
                    Start a Project <ChevronRight className="w-4 h-4" />
                  </a>
                  <a href="#services" className="px-8 py-4 border border-white/10 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/5 transition-colors">
                    Explore Services
                  </a>
                </div>
              </motion.div>
              <motion.div 
                className="relative lg:block"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="aspect-square rounded-3xl overflow-hidden bg-zinc-100 relative group">
                  <img 
                    src="https://picsum.photos/seed/tech/1200/1200" 
                    alt="Technology" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-brand-navy border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-20">
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-cyan mb-4">Our Expertise</h2>
              <h3 className="text-4xl lg:text-5xl font-bold">Solutions for every challenge.</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, i) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-3xl border border-white/5 bg-white/5 hover:border-brand-cyan transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-navy/50 flex items-center justify-center mb-6 border border-white/10 group-hover:border-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-navy transition-all">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                  <p className="text-zinc-400 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-zinc-500 italic">
                        <CheckCircle2 className="w-4 h-4 text-brand-cyan" /> {detail}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => setSelectedService(service)}
                    className="w-full py-3 border border-white/10 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-brand-cyan hover:text-brand-navy hover:border-brand-cyan transition-all"
                  >
                    Get Started
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-brand-cyan mb-4">Portfolio</h2>
                <h3 className="text-4xl lg:text-5xl font-bold italic serif">Recent Works.</h3>
              </div>
              <p className="max-w-md text-zinc-400">
                A glimpse into the systems and digital products we've delivered for our clients across various industries.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-white/5 border border-white/5">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-cyan">{project.category}</span>
                    <span className="w-8 h-[1px] bg-white/10"></span>
                  </div>
                  <h4 className="text-2xl font-bold mb-2">{project.title}</h4>
                  <p className="text-zinc-500 text-sm italic">{project.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-white/5 text-white overflow-hidden relative border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-brand-cyan mb-4">Our Story</h2>
                <h3 className="text-5xl lg:text-7xl font-bold italic serif mb-12 tracking-tight">Software with a human touch.</h3>
                <div className="space-y-8 text-lg text-zinc-400 leading-relaxed">
                  <p>
                    ADITECH started with a simple belief: that technology should be accessible, beautiful, and fundamentally useful. We bridge the gap between complex engineering and elegant user experiences.
                  </p>
                  <p>
                    From our headquarters in Uganda, we serve a global clientele, delivering systems that don't just work—they inspire.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-12 mt-16 pt-16 border-t border-white/10">
                  <div>
                    <div className="text-4xl font-bold mb-2 text-brand-cyan tracking-tighter">100+</div>
                    <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest font-sans">Projects Completed</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2 text-brand-cyan tracking-tighter">50+</div>
                    <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest font-sans">Happy Clients</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] rounded-[4rem] overflow-hidden border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/team/1200/1500" 
                    alt="Team workspace" 
                    className="w-full h-full object-cover opacity-60 grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-cyan text-brand-navy rounded-full p-8 flex flex-col justify-center items-center text-center rotate-12 shadow-2xl">
                  <span className="text-[10px] font-bold uppercase mb-2 tracking-widest">Since</span>
                  <span className="text-5xl font-bold tracking-tighter">2023</span>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-cyan/5 to-transparent"></div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-brand-navy">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-24">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-brand-cyan mb-4">Contact</h2>
                <h3 className="text-5xl lg:text-6xl font-bold mb-12 tracking-tight">Let's build something great.</h3>
                <div className="space-y-12">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <Send className="w-5 h-5 text-brand-cyan" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-2 text-zinc-500 uppercase text-xs tracking-widest">Email us</h4>
                      <p className="text-2xl font-medium tracking-tight">{(import.meta as any).env.VITE_CONTACT_EMAIL || 'hello@aditech.com'}</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-brand-cyan" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-2 text-zinc-500 uppercase text-xs tracking-widest">Business Hours</h4>
                      <p className="text-2xl font-medium tracking-tight">Mon — Fri, 9am — 6pm</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 text-brand-cyan" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-2 text-zinc-500 uppercase text-xs tracking-widest">Quick Connection</h4>
                      <a 
                        href={`https://wa.me/256782010327?text=${encodeURIComponent("Hello ADITECH, I'm inviting you to my WhatsApp inbox to discuss a professional software solution.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-2xl font-medium tracking-tight text-white hover:text-brand-cyan transition-colors flex items-center gap-2 group"
                      >
                        WhatsApp Inbox <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="mt-20 flex gap-6">
                  <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-cyan hover:text-brand-navy transition-all"><Twitter className="w-5 h-5" /></a>
                  <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-cyan hover:text-brand-navy transition-all"><Linkedin className="w-5 h-5" /></a>
                  <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-cyan hover:text-brand-navy transition-all"><Github className="w-5 h-5" /></a>
                </div>
              </div>
              
              <div>
                <div className="bg-white/5 p-10 lg:p-16 rounded-[3rem] border border-white/10">
                  <form onSubmit={handleContactSubmit} className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-2">Your Name</label>
                      <input 
                        type="text" 
                        name="name" 
                        required
                        className="w-full px-6 py-4 bg-brand-navy border border-white/10 rounded-3xl outline-none focus:border-brand-cyan transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-2">Email Address</label>
                      <input 
                        type="email" 
                        name="email" 
                        required
                        className="w-full px-6 py-4 bg-brand-navy border border-white/10 rounded-3xl outline-none focus:border-brand-cyan transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-2">Message</label>
                      <textarea 
                        name="message" 
                        required
                        rows={4}
                        className="w-full px-6 py-4 bg-brand-navy border border-white/10 rounded-3xl outline-none focus:border-brand-cyan transition-colors resize-none"
                        placeholder="Tell us about your project..."
                      ></textarea>
                    </div>
                    <button 
                      type="submit" 
                      disabled={contactStatus !== 'idle'}
                      className="w-full py-5 bg-brand-cyan text-brand-navy rounded-3xl font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors disabled:opacity-50"
                    >
                      {contactStatus === 'sending' ? 'Sending...' : contactStatus === 'success' ? 'Message Sent!' : 'Send Message'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Logo className="w-8 h-8" />
            <span className="font-bold tracking-tight text-xl uppercase">ADITECH</span>
          </div>
          <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
            ©ADITECH SOFTWARE SOLUTIONS 2026
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-500">
            <a href="#" className="hover:text-brand-cyan transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-cyan transition-colors">Terms</a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-brand-navy/80 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-brand-navy rounded-[3rem] p-8 lg:p-12 shadow-2xl border border-white/10"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-8 right-8 p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-brand-cyan" />
              </button>
              
              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-cyan mb-2">Service Request</h3>
                <h4 className="text-3xl font-bold italic serif tracking-tight text-white">{selectedService.title}</h4>
              </div>
              
              <form onSubmit={handleOrderSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-2">Your Name</label>
                    <input name="clientName" required type="text" className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-brand-cyan transition-colors" placeholder="Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-2">Your Email</label>
                    <input name="clientEmail" required type="email" className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-brand-cyan transition-colors" placeholder="Email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-2">Project Details</label>
                  <textarea name="details" required rows={3} className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-brand-cyan transition-colors resize-none" placeholder="Tell us about your requirements..."></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={orderStatus !== 'idle'}
                  className="w-full py-4 bg-brand-cyan text-brand-navy rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors disabled:opacity-50"
                >
                  {orderStatus === 'sending' ? 'Submitting...' : orderStatus === 'success' ? 'Request Sent!' : 'Confirm Request'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <WhatsAppButton />
    </div>
  );
}

function Navbar({ onMenuToggle, onAdminClick }: { onMenuToggle: () => void, onAdminClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 backdrop-blur-xl bg-brand-navy/80 border-b border-white/5 shadow-lg' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <span className="font-bold tracking-tighter text-2xl uppercase tracking-[0.2em] -ml-1">ADITECH</span>
        </a>
        
        <div className="hidden lg:flex items-center gap-12 font-bold text-[10px] uppercase tracking-[0.2em] text-zinc-400">
          <a href="#home" className="hover:text-brand-cyan transition-colors">Home</a>
          <a href="#services" className="hover:text-brand-cyan transition-colors">Services</a>
          <a href="#about" className="hover:text-brand-cyan transition-colors">About</a>
          <a href="#portfolio" className="hover:text-brand-cyan transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-brand-cyan transition-colors">Contact</a>
          <button 
            onClick={onAdminClick}
            className="px-6 py-2 border border-brand-cyan text-brand-cyan rounded-full hover:bg-brand-cyan hover:text-brand-navy transition-all"
          >
            Admin
          </button>
        </div>

        <button onClick={onMenuToggle} className="lg:hidden p-2 text-brand-cyan">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}

function AdminPanel({ onBack, data }: { onBack: () => void, data: any }) {
  return (
    <div className="min-h-screen bg-brand-navy p-8 text-white selection:bg-brand-cyan selection:text-brand-navy">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors text-brand-cyan">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <h1 className="text-3xl font-bold italic serif tracking-tight">Admin Dashboard</h1>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/5 px-6 py-3 rounded-2xl border border-white/10 flex items-center gap-3">
              <Users className="w-5 h-5 text-brand-cyan" />
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">System Ready</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-3 italic serif">
              <Briefcase className="w-5 h-5 text-brand-cyan" /> Recent Orders
            </h2>
            {data.orders.length === 0 ? (
              <div className="bg-white/5 p-12 rounded-[2rem] border border-dashed border-white/10 text-center text-zinc-500">
                No orders yet.
              </div>
            ) : (
              data.orders.map((order: any) => (
                <div key={order.id} className="bg-white/5 p-6 rounded-3xl border border-white/10 flex justify-between items-center hover:border-brand-cyan transition-colors">
                  <div>
                    <h3 className="font-bold text-lg text-brand-cyan">{order.service}</h3>
                    <p className="text-sm text-zinc-500 italic">{order.clientName} · {order.clientEmail}</p>
                  </div>
                  <span className="px-3 py-1 bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {order.status}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-3 italic serif">
              <MessageSquare className="w-5 h-5 text-brand-cyan" /> Messages
            </h2>
            {data.messages.length === 0 ? (
              <div className="bg-white/5 p-12 rounded-[2rem] border border-dashed border-white/10 text-center text-zinc-500">
                No messages yet.
              </div>
            ) : (
              data.messages.map((msg: any) => (
                <div key={msg.id} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-brand-cyan transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-lg">{msg.name}</h4>
                      <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">{msg.email}</p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-cyan">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed italic border-l-2 border-brand-cyan/30 pl-4">
                    "{msg.message}"
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
