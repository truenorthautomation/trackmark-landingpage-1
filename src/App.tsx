import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  MessageCircle, 
  CheckCircle2, 
  Users, 
  Calendar, 
  CreditCard, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Clock, 
  TrendingUp, 
  ChevronDown, 
  Send,
  Menu,
  X,
  ArrowRight,
  AlertCircle,
  LayoutDashboard,
  Settings,
  Bell,
  Instagram,
  Smartphone,
  Shield,
  Upload,
  Video,
  FileVideo
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Logo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="60" height="60" rx="12" fill="#10b981" fillOpacity="0.1" />
    <path 
      d="M35 50 L45 60 L65 40" 
      stroke="#10b981" 
      strokeWidth="8" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

const Navbar = ({ onLegalClick }: { onLegalClick: (panel: 'privacy' | 'terms') => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLegalClick = (panel: 'privacy' | 'terms') => {
    setIsMobileMenuOpen(false);
    // Add a small delay to allow the mobile menu to close before opening the legal drawer
    setTimeout(() => {
      onLegalClick(panel);
    }, 300);
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6",
      isScrolled ? "bg-[#050505]/80 backdrop-blur-2xl border-b border-white/5 py-4" : "bg-transparent"
    )}>
      <div className="container-custom flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <Logo className="w-9 h-9 transition-transform duration-500 group-hover:rotate-12" />
          <span className="text-xl font-bold text-white tracking-tight">TrackMark</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-sm font-semibold text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          <a href="#lead-form" className="btn-primary py-2.5 px-6 rounded-lg">
            Get Free Setup
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 md:hidden flex flex-col items-center justify-center p-8 backdrop-blur-3xl"
          >
            <button 
              className="absolute top-6 right-6 text-white p-2" 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} strokeWidth={1.5} />
            </button>
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
                closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }
              }}
              className="flex flex-col items-center gap-8 text-center"
            >
              {[
                { name: "Features", href: "#features" },
                { name: "Pricing", href: "#pricing" },
                { name: "FAQ", href: "#faq" }
              ].map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  variants={{
                    open: { opacity: 1, y: 0 },
                    closed: { opacity: 0, y: 10 }
                  }}
                  className="text-2xl font-semibold text-white hover:text-emerald-neon transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a 
                href="#lead-form"
                variants={{
                  open: { opacity: 1, scale: 1 },
                  closed: { opacity: 0, scale: 0.95 }
                }}
                className="bg-emerald-neon text-black px-8 py-3 rounded-lg font-medium text-lg mt-4" 
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Free Setup
              </motion.a>

              {/* Legal Section in Mobile Menu */}
              <motion.div
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: 10 }
                }}
                className="pt-8 border-t border-white/10 w-full max-w-[200px]"
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-4">Legal</p>
                <div className="flex flex-col gap-4">
                  <button 
                    onClick={() => handleLegalClick('privacy')}
                    className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </button>
                  <button 
                    onClick={() => handleLegalClick('terms')}
                    className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                  >
                    Terms of Service
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const DashboardPreview = () => {
  return (
    <div className="relative w-full max-w-5xl mx-auto mt-12 lg:mt-0">
      <div className="absolute -inset-10 bg-emerald-neon/5 blur-[120px] rounded-full opacity-30" />
      <div className="glass-card p-6 overflow-hidden relative border-white/5 shadow-2xl">
        {/* Mock Dashboard Header */}
        <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/5 rounded-xl" />
            <div className="space-y-1.5">
              <div className="h-3 w-32 bg-white/5 rounded-full" />
              <div className="h-2 w-20 bg-white/5 rounded-full opacity-50" />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center">
              <Bell size={14} className="text-gray-400" />
            </div>
            <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center">
              <Settings size={14} className="text-gray-400" />
            </div>
          </div>
        </div>
        
        {/* Mock Stats */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Active Members', value: '1,284', color: 'text-emerald-neon' },
            { label: 'Monthly Revenue', value: '₹1,24,450', color: 'text-white' },
            { label: 'Attendance Today', value: '84%', color: 'text-emerald-neon' }
          ].map((stat, i) => (
            <div key={i} className="bg-white/[0.02] p-4 rounded-2xl border border-white/5">
              <p className="text-[9px] text-gray-500 uppercase tracking-wider mb-2 font-semibold">{stat.label}</p>
              <p className={cn("text-xl font-bold", stat.color)}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Mock Chart Area */}
        <div className="h-48 bg-white/[0.02] rounded-2xl border border-white/5 flex items-end justify-around p-6 gap-3">
          {[40, 70, 45, 90, 65, 80, 55, 95, 75, 85].map((h, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.5 + i * 0.05, duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
              className="w-full bg-gradient-to-t from-emerald-neon/5 to-emerald-neon/40 rounded-t-lg"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5, backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
    className="glass-card p-6 border-white/5 group relative overflow-hidden"
  >
    <div className="w-10 h-10 bg-emerald-neon/10 rounded-lg flex items-center justify-center mb-6 transition-all">
      <Icon className="text-emerald-neon w-5 h-5" />
    </div>
    <h3 className="text-lg md:text-xl font-semibold mb-3 text-white">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/5 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-base font-medium text-white group-hover:text-emerald-neon transition-colors duration-300">{question}</span>
        <div className={cn(
          "w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center group-hover:border-emerald-neon/50 transition-all duration-300",
          isOpen && "bg-emerald-neon border-emerald-neon"
        )}>
          <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", isOpen ? "rotate-180 text-black" : "text-gray-500")} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-gray-400 leading-relaxed max-w-2xl">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FeatureItem = ({ text, included = false, className }: { text: string, included?: boolean, className?: string }) => (
  <li className={cn("flex items-center gap-3 text-sm transition-colors", included ? "text-gray-300" : "text-gray-600", className)}>
    {included ? (
      <CheckCircle2 className="text-emerald-neon w-4 h-4 flex-shrink-0" />
    ) : (
      <X className="text-gray-700 w-4 h-4 flex-shrink-0" />
    )}
    <span className={cn(!included && "line-through opacity-50")}>{text}</span>
  </li>
);

// --- Main App ---

export default function App() {
  const [isYearly, setIsYearly] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    gymName: '',
    phoneNumber: '',
    city: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<'privacy' | 'terms' | null>(null);
  const [visibleFAQsCount, setVisibleFAQsCount] = useState(5);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const drawerContentRef = useRef<HTMLDivElement>(null);

  // Prevent body scroll when panel is open and reset drawer scroll
  useEffect(() => {
    if (activePanel) {
      document.body.style.overflow = 'hidden';
      // Reset scroll position of drawer content when it opens
      if (drawerContentRef.current) {
        drawerContentRef.current.scrollTop = 0;
      }
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activePanel]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setSubmissionError(null);
    
    try {
      const message = `Hi, I just applied for TrackMark Free Setup.\n\nName: ${formData.fullName}\nGym Name: ${formData.gymName}\nPhone: ${formData.phoneNumber}\nCity: ${formData.city}\n\nPlease find my details above. I will send my gym video here for verification.`;
      
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/+919372284941?text=${encodedMessage}`;

      // Show a brief loading state before redirecting
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      window.open(whatsappUrl, '_blank');
      
      setSubmittedData(formData);
      setIsSubmitted(true);
      setFormData({ fullName: '', gymName: '', phoneNumber: '', city: '' });
    } catch (error) {
      console.error('Submission failed:', error);
      setSubmissionError('Something went wrong. Please try again or contact us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-emerald-neon selection:text-black">
      <Navbar onLegalClick={(panel) => setActivePanel(panel)} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-neon/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container-custom grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-neon/10 border border-emerald-neon/20 text-emerald-neon text-[11px] font-bold uppercase tracking-widest mb-8">
              <Zap className="w-4 h-4" />
              Next-Gen Gym Management
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1] text-white">
              Run Your Gym Like a <span className="text-emerald-neon text-gradient">Business</span>
            </h1>
            <p className="text-base md:text-lg text-gray-400 mb-12 max-w-lg leading-relaxed">
              Track members, payments, attendance and growth — all in one powerful dashboard designed for modern fitness facilities.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href="https://wa.me/+919372284941?text=Hi%20I%20want%20to%20know%20more%20about%20TrackMark"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <a 
                href="#lead-form"
                className="btn-secondary"
              >
                Get Free Setup
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <DashboardPreview />
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section-padding bg-white/[0.01] relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-neon/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="container-custom">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight text-white">The Cost of Manual Management</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">Running a gym is hard enough. Don't let outdated systems hold you back from scaling.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: AlertCircle, title: "Missed Payments", desc: "Revenue loss from expired memberships you didn't catch." },
              { icon: Users, title: "Manual Tracking", desc: "Wasting hours on spreadsheets instead of coaching members." },
              { icon: BarChart3, title: "No Insights", desc: "Blindly running the business without knowing your growth stats." },
              { icon: Clock, title: "Time Wasted", desc: "Repetitive admin tasks that could be fully automated." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <item.icon className="text-red-500/80 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-emerald-neon/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="container-custom grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight tracking-tight text-white">
              TrackMark: The <span className="text-emerald-neon text-gradient">Smarter</span> Way to Scale
            </h2>
            <div className="space-y-8 max-w-xl">
              {[
                "Centralized dashboard for all your facilities",
                "Automated renewal alerts & payment reminders",
                "Real-time member attendance tracking",
                "Clean, intuitive UI that your staff will love"
              ].map((text, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-5"
                >
                  <div className="mt-1 w-6 h-6 bg-emerald-neon/10 rounded-full flex items-center justify-center flex-shrink-0 border border-emerald-neon/20">
                    <CheckCircle2 className="text-emerald-neon w-3.5 h-3.5" />
                  </div>
                  <p className="text-base md:text-lg text-gray-300 leading-relaxed">{text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <div className="grid grid-cols-2 gap-8 relative">
            <div className="absolute inset-0 bg-emerald-neon/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="space-y-8 pt-16">
              <div className="glass-card p-6 border-white/5 group">
                <LayoutDashboard className="text-emerald-neon mb-5 w-6 h-6" />
                <h4 className="font-bold text-base mb-4 text-white">Unified View</h4>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '75%' }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                    className="h-full bg-emerald-neon shadow-[0_0_10px_rgba(16,185,129,0.5)]" 
                  />
                </div>
              </div>
              <div className="glass-card p-6 group">
                <Users className="text-blue-400 mb-5 w-6 h-6" />
                <h4 className="font-bold text-base mb-4 text-white">Member CRM</h4>
                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest">Active: 450 • New: 12</p>
              </div>
            </div>
            <div className="space-y-8">
              <div className="glass-card p-6 group">
                <CreditCard className="text-purple-400 mb-5 w-6 h-6" />
                <h4 className="font-bold text-base mb-4 text-white">Payments</h4>
                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest">Pending: ₹1,200</p>
              </div>
              <div className="glass-card p-6 border-white/5 group">
                <Bell className="text-emerald-neon mb-5 w-6 h-6" />
                <h4 className="font-bold text-base mb-4 text-white">Automations</h4>
                <div className="flex gap-2.5">
                  {[1,2,3,4].map(i => <div key={i} className="w-2 h-2 rounded-full bg-emerald-neon/40 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding relative overflow-hidden bg-[#050505]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="container-custom relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight text-white">
              Powerful Features Built for <span className="text-emerald-neon text-gradient">Gym Owners</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Everything you need to manage and grow your fitness facility in one powerful, intuitive platform.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { 
                icon: ShieldCheck, 
                title: "Smart Access Control", 
                desc: "Secure your facility with automated entry tracking and QR-based member check-ins." 
              },
              { 
                icon: CreditCard, 
                title: "Automated Billing", 
                desc: "Say goodbye to manual tracking. Automated invoices and payment reminders for every member." 
              },
              { 
                icon: Smartphone, 
                title: "Member Mobile App", 
                desc: "Give your members a premium experience with a dedicated app for progress tracking and renewals." 
              },
              { 
                icon: Users, 
                title: "Staff Management", 
                desc: "Manage your team, assign roles, and track performance with built-in staff dashboards." 
              },
              { 
                icon: BarChart3, 
                title: "Advanced Analytics", 
                desc: "Make data-driven decisions with real-time insights into revenue, growth, and retention." 
              },
              { 
                icon: Shield, 
                title: "Enterprise Security", 
                desc: "Your business data is protected with bank-grade encryption and daily cloud backups." 
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="group p-10 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-emerald-neon/30 transition-all duration-500 shadow-2xl shadow-black/50"
              >
                <div className="w-14 h-14 rounded-2xl bg-emerald-neon/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 border border-emerald-neon/20">
                  <feature.icon className="w-7 h-7 text-emerald-neon" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-emerald-neon transition-colors">{feature.title}</h3>
                <p className="text-gray-400 text-base leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="section-padding relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.04)_0%,transparent_70%)] pointer-events-none" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">Why Gym Owners Choose Us</h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              We focus on the metrics that matter for your business growth and operational efficiency.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <TrendingUp className="w-7 h-7 text-emerald-neon" />,
                value: "30%",
                label: "Revenue Increase",
                desc: "By reducing missed renewals and churn through automated follow-ups."
              },
              {
                icon: <Clock className="w-7 h-7 text-emerald-neon" />,
                value: "15h",
                label: "Weekly Time Saved",
                desc: "Through automated admin, tracking, and member management."
              },
              {
                icon: <ShieldCheck className="w-7 h-7 text-emerald-neon" />,
                value: "100%",
                label: "Business Control",
                desc: "Total visibility into every aspect of your gym from a single dashboard."
              }
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-10 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-emerald-neon/10 flex items-center justify-center mb-8 border border-emerald-neon/20 group-hover:border-emerald-neon/40 transition-colors">
                  {benefit.icon}
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
                  {benefit.value}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{benefit.label}</h3>
                <p className="text-gray-400 text-base leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.08)_0%,transparent_50%)] pointer-events-none" />
        <div className="container-custom">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">Simple, Transparent Pricing</h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">Choose the plan that fits your facility's size and goals.</p>
            
            {/* Toggle Switch */}
            <div className="mt-12 flex items-center justify-center gap-5">
              <span className={cn("text-sm font-bold transition-colors", !isYearly ? "text-white" : "text-gray-500")}>Monthly</span>
              <button 
                onClick={() => setIsYearly(!isYearly)}
                className="w-14 h-7 bg-white/10 rounded-full p-1 relative transition-all border border-white/5"
              >
                <motion.div 
                  animate={{ x: isYearly ? 28 : 0 }}
                  className="w-5 h-5 bg-emerald-neon rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                />
              </button>
              <div className="flex items-center gap-3">
                <span className={cn("text-sm font-bold transition-colors", isYearly ? "text-white" : "text-gray-500")}>Yearly</span>
                <span className="bg-emerald-neon/10 text-emerald-neon text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-neon/20">
                  Save Up to ₹12,000
                </span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 items-stretch max-w-7xl mx-auto">
            {/* Starter Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 border-white/5 flex flex-col opacity-80 hover:opacity-100 transition-all duration-500"
            >
              <div className="mb-10">
                <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-3">Limited features</div>
                <h3 className="text-2xl font-bold mb-4 text-white">Starter</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white tracking-tight">
                    ₹{isYearly ? "12,999" : "1,499"}
                  </span>
                  <span className="text-gray-500 text-sm font-medium">/{isYearly ? "yr" : "mo"}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">Perfect for small studios just starting out.</p>
              </div>
              
              <div className="space-y-8 mb-12 flex-grow">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Core Features</h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Up to 100 Members" included />
                    <FeatureItem text="Basic Dashboard" included />
                    <FeatureItem text="Attendance Tracking" included />
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Automation</h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Manual Renewals" included />
                    <FeatureItem text="WhatsApp Integration" />
                  </ul>
                </div>
              </div>

              <a 
                href="https://wa.me/+919372284941?text=Hi%2C%20I%20want%20to%20purchase%20the%20Starter%20plan" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-xl border border-white/10 font-bold text-sm hover:bg-white/5 transition-all text-center text-white"
              >
                Get Starter Plan
              </a>
            </motion.div>

            {/* Growth Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 border-emerald-neon/30 relative flex flex-col scale-[1.05] z-10 bg-emerald-neon/[0.03] shadow-2xl shadow-emerald-neon/10"
            >
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-neon text-black text-[11px] font-bold uppercase tracking-widest px-6 py-1.5 rounded-full shadow-xl">
                ⭐ Most Popular
              </div>
              
              <div className="mb-10">
                <div className="text-emerald-neon text-[10px] font-bold uppercase tracking-widest mb-3">Best value for most gyms</div>
                <h3 className="text-3xl font-bold mb-4 text-white">Growth</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-bold text-white tracking-tight">
                    ₹{isYearly ? "32,999" : "3,499"}
                  </span>
                  <span className="text-gray-500 text-sm font-medium">/{isYearly ? "yr" : "mo"}</span>
                </div>
                {isYearly && <div className="text-emerald-neon text-xs font-bold mb-4">Save ₹9,000 annually</div>}
                <p className="text-gray-400 text-sm leading-relaxed">Complete system for expanding facilities.</p>
              </div>

              <div className="space-y-8 mb-12 flex-grow">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-neon/60 mb-4">Core Features</h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Up to 500 Members" included />
                    <FeatureItem text="Advanced Dashboard" included />
                    <FeatureItem text="Attendance Tracking" included />
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-neon/60 mb-4">Automation</h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Automated Renewals" included />
                    <FeatureItem text="WhatsApp Integration" included />
                    <FeatureItem text="Payment Reminders" included />
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-neon/60 mb-4">Analytics</h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Basic analytics (renewal rate %)" included />
                  </ul>
                </div>
              </div>

              <a 
                href="https://wa.me/+919372284941?text=Hi%2C%20I%20want%20to%20purchase%20the%20Growth%20plan" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full py-5"
              >
                Get Growth Plan
              </a>
            </motion.div>

            {/* Enterprise Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 border-white/5 flex flex-col opacity-90 hover:opacity-100 transition-all duration-500"
            >
              <div className="mb-10">
                <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-3">🔴 Advanced operations</div>
                <h3 className="text-3xl font-bold mb-4 text-white">Enterprise</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-bold text-white tracking-tight">
                    ₹{isYearly ? "47,999" : "4,999"}
                  </span>
                  <span className="text-gray-500 text-sm font-medium">/{isYearly ? "yr" : "mo"}</span>
                </div>
                {isYearly && <div className="text-emerald-neon text-xs font-bold mb-4">Save ₹12,000 annually</div>}
                <p className="text-gray-400 text-sm leading-relaxed">Everything in Growth</p>
              </div>

              <div className="space-y-10 mb-12 flex-grow">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-neon mb-4 flex items-center gap-2">
                    <span>🧠</span> Business Control Features
                  </h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Staff dashboard (role-based)" included />
                    <FeatureItem text="Multi-branch support" included className="font-bold text-white" />
                    <FeatureItem text="Advanced analytics (Revenue, Retention)" included />
                    <FeatureItem text="Missed renewals tracking" included />
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-neon mb-4 flex items-center gap-2">
                    <span>📲</span> Product-Level Features
                  </h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Custom branded app (APK / Web)" included className="font-bold text-white" />
                    <FeatureItem text="Weekly WhatsApp summary reports" included />
                    <FeatureItem text="Smart alerts (Expiring/Drop)" included />
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-neon mb-4 flex items-center gap-2">
                    <span>⚙️</span> Automation Power
                  </h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Full WhatsApp automation flows" included className="font-bold text-white" />
                    <FeatureItem text="Follow-up reminders (1st, 2nd, final)" included />
                    <FeatureItem text="Inactive re-engagement system" included />
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-neon mb-4 flex items-center gap-2">
                    <span>🎯</span> Premium Support
                  </h4>
                  <ul className="space-y-4">
                    <FeatureItem text="Staff training included" included />
                    <FeatureItem text="Priority support" included />
                    <FeatureItem text="Monthly system optimization" included />
                  </ul>
                </div>
              </div>

              <div className="mt-auto">
                <p className="text-center text-[11px] font-bold text-emerald-neon/80 italic mb-8 py-3 px-4 bg-emerald-neon/5 rounded-xl border border-emerald-neon/10">
                  “For gym owners running a business, not just a gym”
                </p>
                <a 
                  href="https://wa.me/+919372284941?text=Hi%2C%20I%20want%20to%20purchase%20the%20Enterprise%20plan" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl border border-white/10 font-bold text-sm hover:bg-white/5 transition-all text-center text-white block"
                >
                  Get Enterprise Plan
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section-padding bg-black border-y border-white/5 relative overflow-hidden">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Alex Rivera", gym: "Iron Forge MMA", text: "TrackMark changed how we handle renewals. We haven't missed a single payment in 6 months." },
              { name: "Sarah Chen", gym: "Zenith Fitness", text: "The attendance tracking is a game changer. I can finally see which classes are actually profitable." },
              { name: "Marcus Thorne", gym: "Elite Combat Club", text: "Setup was incredibly fast. The team migrated all our Google Sheets data in one afternoon." }
            ].map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5 border-white/5 italic text-gray-300 relative group"
              >
                <p className="mb-6 relative z-10 text-sm md:text-base leading-relaxed font-light">"{t.text}"</p>
                <div className="flex items-center gap-3 not-italic relative z-10">
                  <div className="w-10 h-10 bg-emerald-neon/10 rounded-full border border-emerald-neon/20 flex items-center justify-center font-bold text-emerald-neon">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white tracking-tight">{t.name}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-neon/80">{t.gym}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-padding bg-black">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-white">Frequently Asked Questions</h2>
            <div className="space-y-2">
              <AnimatePresence mode="popLayout">
                {[
                  {
                    question: "Is TrackMark suitable for small gyms?",
                    answer: "Absolutely. TrackMark is designed to scale. Whether you have 50 members or 5,000, our system adapts to your needs without overwhelming you with complexity."
                  },
                  {
                    question: "How long does setup take?",
                    answer: "Most facilities are up and running within 24-48 hours. Our team handles the heavy lifting, including data migration and initial configuration."
                  },
                  {
                    question: "Do I need technical knowledge?",
                    answer: "Not at all. If you can use a smartphone, you can use TrackMark. We've built the UI to be intuitive and user-friendly for both owners and staff."
                  },
                  {
                    question: "Can I track payments and attendance together?",
                    answer: "Yes, they are fully integrated. You can even set it up so members can't check in if their membership has expired or they have pending dues."
                  },
                  {
                    question: "Is support included?",
                    answer: "Yes, premium support is included in all our plans. You'll have a dedicated account manager to help you with any questions or custom needs."
                  },
                  {
                    question: "Can I use TrackMark on multiple devices?",
                    answer: "Yes, TrackMark is a cloud-based platform. You can access your dashboard from any device with an internet connection, including smartphones, tablets, and computers."
                  },
                  {
                    question: "Is my data secure?",
                    answer: "We take data security very seriously. TrackMark uses industry-standard encryption and secure cloud storage to ensure your business and member data is always protected."
                  },
                  {
                    question: "Can I export my data if I decide to leave?",
                    answer: "Yes, you own your data. You can export member lists, payment history, and attendance records at any time in standard formats like CSV or Excel."
                  },
                  {
                    question: "Do you offer staff training?",
                    answer: "Yes, we provide comprehensive onboarding and training for you and your staff to ensure everyone is comfortable using the system from day one."
                  },
                  {
                    question: "What happens if I have a technical issue?",
                    answer: "Our support team is available via WhatsApp and email to help you resolve any technical issues quickly. Enterprise plan users also get priority support."
                  }
                ].slice(0, visibleFAQsCount).map((faq, i) => (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ 
                      duration: 0.4,
                      delay: (i % 5) * 0.1,
                      ease: [0.23, 1, 0.32, 1]
                    }}
                    layout
                  >
                    <FAQItem 
                      question={faq.question}
                      answer={faq.answer}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            <div className="mt-12 text-center">
              <button
                onClick={() => {
                  if (visibleFAQsCount >= 10) {
                    setVisibleFAQsCount(5);
                  } else {
                    setVisibleFAQsCount(prev => Math.min(prev + 5, 10));
                  }
                }}
                className="btn-secondary px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95"
              >
                {visibleFAQsCount >= 10 ? "Show Less" : "Load More Questions"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Form Section */}
      <section id="lead-form" className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)] pointer-events-none" />
        <div className="container-custom relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8 md:p-16 border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-neon/5 blur-[100px] rounded-full pointer-events-none" />
              
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-emerald-neon/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-neon/20">
                    <CheckCircle2 className="text-emerald-neon w-10 h-10" />
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">Application Received Successfully</h2>
                  <div className="space-y-6 text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed text-base md:text-lg">
                    <p>To complete your application, please continue on WhatsApp.</p>
                    <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/5 text-left">
                      <p className="font-bold text-white mb-3 text-sm uppercase tracking-widest">Kindly send:</p>
                      <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-neon" />
                          A short video of your gym (5–10 seconds)
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-neon" />
                          Any additional details if required
                        </li>
                      </ul>
                    </div>
                    <p className="text-sm italic">
                      Our team will review your request shortly after receiving your message. Please ensure that the video clearly shows your gym setup.
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-center gap-6">
                    <a 
                      href={`https://wa.me/+919372284941?text=${encodeURIComponent(`Hi, I just applied for TrackMark Free Setup.\n\nName: ${submittedData?.fullName}\nGym Name: ${submittedData?.gymName}\nPhone: ${submittedData?.phoneNumber}\nCity: ${submittedData?.city}\n\nPlease find my details above. I will send my gym video here for verification.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full sm:w-auto px-10"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Continue on WhatsApp
                    </a>
                    <p className="text-xs text-gray-500">You will be redirected to WhatsApp to complete the process.</p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-sm font-bold text-gray-400 hover:text-white transition-colors mt-4"
                    >
                      ← Back to form
                    </button>
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">Get Your Free Setup</h2>
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                      Fill out the form below and our team will reach out to set up your custom gym dashboard.
                    </p>
                  </div>

                  <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-8 max-w-2xl mx-auto">
                    {submissionError && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-5 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-4"
                      >
                        <AlertCircle className="text-red-500 w-6 h-6 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-200">{submissionError}</p>
                      </motion.div>
                    )}
                    
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-2.5">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Rahul Sharma"
                          className="input-field"
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2.5">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500 ml-1">Gym Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Iron Forge Fitness"
                          className="input-field"
                          value={formData.gymName}
                          onChange={(e) => setFormData({...formData, gymName: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-2.5">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500 ml-1">Phone Number</label>
                        <input
                          required
                          type="tel"
                          placeholder="+91 91234 56789"
                          className="input-field"
                          value={formData.phoneNumber}
                          onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2.5">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500 ml-1">City</label>
                        <input
                          required
                          type="text"
                          placeholder="Mumbai"
                          className="input-field"
                          value={formData.city}
                          onChange={(e) => setFormData({...formData, city: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
                      <p className="text-sm text-gray-400 leading-relaxed">
                        <span className="text-emerald-neon font-bold">Note:</span> After submission, please send your gym video on WhatsApp for verification. This helps us verify real gym owners and avoid spam.
                      </p>
                    </div>

                    <div className="pt-4">
                      <button
                        disabled={isSubmitting}
                        type="submit"
                        className="btn-primary w-full py-5 text-base"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-3">
                            <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                            Redirecting to WhatsApp...
                          </span>
                        ) : (
                          <>
                            Apply for Free Setup
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                      <div className="mt-8 flex items-center justify-center gap-3 text-gray-500">
                        <ShieldCheck className="w-5 h-5 text-emerald-neon" />
                        <p className="text-xs font-bold uppercase tracking-widest">Secure & Confidential • No Credit Card Required</p>
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="container-custom relative z-10">
          <h2 className="text-2xl md:text-4xl font-semibold mb-8 text-white">Stop Losing Members. <br />Start Scaling Your Gym.</h2>
          <a 
            href="#lead-form"
            className="inline-flex items-center gap-3 bg-emerald-neon text-black px-8 py-3.5 rounded-lg font-semibold text-base md:text-lg hover:bg-emerald-neon/90 transition-all shadow-xl shadow-emerald-neon/20"
          >
            Start Now
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="section-padding border-t border-white/5 bg-black relative overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-16">
            <div className="space-y-4 max-w-md">
              <div className="flex items-center gap-2.5">
                <Logo className="w-8 h-8" />
                <span className="text-lg font-semibold text-white tracking-tight">TrackMark</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                The ultimate management system for modern Gym & MMA facilities. Built for owners who demand growth and efficiency.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h5 className="text-xs font-semibold text-white uppercase tracking-wider">Product</h5>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                  <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                  <li><a href="#benefits" className="hover:text-white transition-colors">Benefits</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="text-xs font-semibold text-white uppercase tracking-wider">Company</h5>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li>
                    <button 
                      onClick={() => setActivePanel('privacy')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => setActivePanel('terms')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Terms of Service
                    </button>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="text-xs font-semibold text-white uppercase tracking-wider">Contact</h5>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><a href="https://wa.me/+919372284941?text=Hi%20I%20want%20to%20know%20more%20about%20TrackMark" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp Support</a></li>
                  <li><a href="mailto:support.trackmark@gmail.com" className="hover:text-white transition-colors">Email Us</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-600 font-medium tracking-tight">© 2026 TrackMark Systems. All rights reserved.</p>
            <div className="flex gap-4">
              {[
                { Icon: MessageCircle, href: "https://wa.me/+919372284941", label: "WhatsApp" },
                { Icon: Instagram, href: "https://www.instagram.com/trackmark.io", label: "Instagram" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 hover:text-emerald-neon hover:bg-emerald-neon/10 transition-all duration-300"
                >
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Side Panel Widget */}
      <AnimatePresence>
        {activePanel && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePanel(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
            />
            
            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full md:w-[500px] bg-[#050505] border-l border-white/10 z-[9999] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between shrink-0">
                <h3 className="text-lg font-semibold text-white">
                  {activePanel === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
                </h3>
                <button 
                  onClick={() => setActivePanel(null)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div 
                ref={drawerContentRef}
                className="flex-grow overflow-y-auto p-6 md:p-8 custom-scrollbar pt-8 pb-12"
              >
                <div className="prose prose-invert prose-sm max-w-none space-y-8 text-gray-400">
                  {activePanel === 'privacy' ? (
                    <>
                      <p className="text-white font-medium">We value your privacy and are committed to protecting your data.</p>
                      
                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">1. Information We Collect</h4>
                        <p>We collect basic information such as your name, phone number, gym name, and location when you fill out our forms or contact us. This information is required to understand your business and provide our services effectively.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">2. How We Use Your Information</h4>
                        <p>Your data is used strictly for:</p>
                        <ul className="list-disc pl-5 space-y-1">
                          <li>Communication regarding your inquiry</li>
                          <li>Setting up and onboarding your gym dashboard</li>
                          <li>Providing customer support</li>
                          <li>Improving our services</li>
                        </ul>
                        <p>We do not use your information for unrelated marketing without your consent.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">3. Data Protection</h4>
                        <p>We take appropriate security measures to protect your information from unauthorized access, misuse, or disclosure. Your data is stored securely and only accessible to authorized personnel.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">4. No Data Sharing</h4>
                        <p>We do not sell, rent, or share your personal or business data with third parties unless required by law.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">5. Media & File Uploads</h4>
                        <p>Any files uploaded (such as gym verification videos) are used only for verification purposes and are not shared publicly or used for marketing without permission.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">6. User Responsibility</h4>
                        <p>You are responsible for providing accurate and updated information. Incorrect data may affect service quality.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">7. Consent</h4>
                        <p>By submitting your details, you agree to the collection and use of your data as described in this policy.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">8. Updates</h4>
                        <p>We may update this policy from time to time. Continued use of our services implies acceptance of the updated policy.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">9. Contact</h4>
                        <p>You can reach out through our official contact channels for any privacy concerns.</p>
                      </section>

                      <p className="text-xs pt-4 border-t border-white/5">Last updated: April 2026</p>
                    </>
                  ) : (
                    <>
                      <p className="text-white font-medium">By using TrackMark services, you agree to the following terms:</p>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">1. Service Agreement</h4>
                        <p>TrackMark provides gym management systems based on selected plans (Starter, Growth, Enterprise). Features vary accordingly.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">2. Payments & Billing</h4>
                        <p>All plans are prepaid. Services are activated only after successful payment. Payments are non-refundable once service is initiated.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">3. Free Trial Policy</h4>
                        <p>Free trial access is granted only after verification. We reserve the right to approve or reject any request.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">4. User Responsibilities</h4>
                        <p>Users must:</p>
                        <ul className="list-disc pl-5 space-y-1">
                          <li>Provide accurate information</li>
                          <li>Use the system responsibly</li>
                          <li>Avoid misuse or illegal activity</li>
                        </ul>
                        <p>Violation may result in suspension or termination.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">5. Service Modifications</h4>
                        <p>We may update features, pricing, or system functionality at any time to improve service quality.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">6. Downtime</h4>
                        <p>We aim for reliability but are not liable for temporary downtime or technical issues.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">7. Data Responsibility</h4>
                        <p>Users are responsible for the accuracy and management of their data within the system.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">8. Termination</h4>
                        <p>We reserve the right to suspend or terminate services in case of misuse or policy violations.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">9. Support</h4>
                        <p>Support is provided based on the selected plan. Higher-tier plans receive priority support.</p>
                      </section>

                      <section className="space-y-3">
                        <h4 className="text-white font-semibold">10. Agreement</h4>
                        <p>By using our services, you confirm that you agree to these terms.</p>
                      </section>

                      <p className="text-xs pt-4 border-t border-white/5">Last updated: April 2026</p>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sticky WhatsApp Button */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        href="https://wa.me/+919372284941?text=Hi%20I%20want%20to%20know%20more%20about%20TrackMark"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:shadow-[#25D366]/40 transition-shadow"
      >
        <MessageCircle className="text-white w-8 h-8 fill-white" />
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full border-2 border-black flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
        </div>
      </motion.a>
    </div>
  );
}
