import React, { useState, useEffect, useCallback } from 'react';
import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Building2,
  Shield,
  Wrench,
  Home as HomeIcon,
  Settings,
  Layers,
  ExternalLink,
  Linkedin,
  Hammer,
  Droplet,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut', delay: i * 0.06 }
  })
};
const easeSpring = { type: 'spring', stiffness: 220, damping: 20 };

type Service = {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  details: string;
};

type SubService = {
  key: string;
  label: string;
  desc: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
};

const WATERPROOFING_SUBSERVICES: SubService[] = [
  { key: 'construction', label: 'Construction', desc: 'End-to-end builds with strong QA and timeline control.', icon: Hammer },
  { key: 'restoration', label: 'Restoration', desc: 'Revive damaged structures with proven repair methods.', icon: Building2 },
  { key: 'waterproofing', label: 'Waterproofing', desc: 'Membranes, coatings, and details that keep water out.', icon: Droplet },
  { key: 'concrete-restoration', label: 'Concrete Restoration', desc: 'Crack injection, rebar treatment, and surface repair.', icon: Shield },
  { key: 'grouting', label: 'Grouting', desc: 'High-bond grouts for void filling and anchoring.', icon: Wrench },
  { key: 'tile-stone-laying', label: 'Tile & Natural Stone Laying', desc: 'Flat, durable finishes with clean detailing.', icon: Layers },
  { key: 'insulation-systems', label: 'Insulation Systems', desc: 'Thermal solutions that cut heat gain/loss.', icon: Settings },
  { key: 'joint-sealing', label: 'Joint Sealing', desc: 'Long-life sealants for movement and weather.', icon: HomeIcon }
];

function ServiceModal({
  open,
  onClose,
  title,
  details,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  details: string;
}) {
  const onKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onKey]);

  const showSubServices = title.toLowerCase().includes('water');

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            aria-hidden
            className="fixed inset-0 z-[100] bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[101] grid place-items-center px-4"
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <div
              className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl ring-1 ring-gray-200 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute -top-28 -right-28 h-56 w-56 rounded-full bg-red-100 blur-3xl pointer-events-none" />
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">{title}</h3>
                    <div className="mt-2 h-1.5 w-16 bg-red-600 rounded-full" />
                  </div>
                  <button
                    onClick={onClose}
                    className="shrink-0 inline-flex items-center justify-center rounded-full p-2 hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors"
                    aria-label="Close modal"
                  >
                    <X size={22} />
                  </button>
                </div>

                <p className="mt-5 text-gray-700 leading-relaxed">{details}</p>

                {showSubServices && (
                  <div className="mt-6">
                    <h4 className="text-gray-900 font-semibold mb-3">Related services</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {WATERPROOFING_SUBSERVICES.map((ss) => (
                        <Link
                          key={ss.key}
                          to={`/services#${ss.key}`}
                          onClick={onClose}
                          className="group flex items-start gap-3 rounded-lg border border-gray-200 hover:border-red-200 hover:bg-red-50/40 p-3 transition-colors"
                        >
                          <ss.icon className="text-red-600 mt-0.5" size={18} />
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                              {ss.label}
                              <ExternalLink size={14} className="text-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="text-sm text-gray-600">{ss.desc}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/923342822561"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 text-white px-5 py-3 font-semibold hover:bg-red-700 transition-colors"
                  >
                    <MessageCircle size={18} />
                    Chat on WhatsApp
                  </a>
                  <button
                    onClick={() => (window.location.href = 'tel:+923342822561')}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-gray-900 text-gray-900 px-5 py-3 font-semibold hover:bg-gray-900 hover:text-white transition-colors"
                  >
                    <Phone size={18} />
                    Call Now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [currentPartner, setCurrentPartner] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [heroParallax, setHeroParallax] = useState(0);
  const [isMdUp, setIsMdUp] = useState<boolean>(() => (typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true));

  // NEW: mobile menu
  const [mobileOpen, setMobileOpen] = useState(false);

  // NEW: modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalDetails, setModalDetails] = useState('');

  const partners = [
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-1-1.png", name: "Partner 1" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/05/e9d1f9d836323f69e3c0d8661a04a70e.jpeg", name: "Partner 2" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-2.png", name: "Partner 3" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-3.png", name: "Partner 4" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-4.png", name: "Partner 5" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/05/dolmen.png", name: "Dolmen" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-6.png", name: "Partner 6" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-7.png", name: "Partner 7" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/05/total-construction.png", name: "Total Construction" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-1.png", name: "Partner 8" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-2.png", name: "Partner 9" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-3.png", name: "Partner 10" },
    { url: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design.png", name: "Partner 11" }
  ];

  const projects = [
    { name: "Paragon Golf View Apartments (PGA)", service: "Basement Water Proofing", location: "Bahria Town Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Picture2.jpg" },
    { name: "Grove Residency", service: "Water Proofing", location: "Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-4.png" },
    { name: "Marquee Mezzanine", service: "Water Proofing", location: "Nooriabad Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-9.png" },
    { name: "Cotton Empire Industry", service: "Water Proofing", location: "Bahria Town Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-2-2.png" },
    { name: "RCS", service: "Restoration & Water Proofing", location: "Bahria Town Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/rcs.jpg" },
    { name: "Siddique Sons Denim Dynasty", service: "Protective Coating", location: "Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-3-2.png" },
    { name: "Zaman Textile Mills (Pvt) Ltd", service: "Restoration & Water Proofing", location: "Kotri, Sindh - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-5.png" },
    { name: "Royal Swiss Hotel", service: "Restoration & Water Proofing", location: "Lahore - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-6.png" }
  ];

  const services: Service[] = [
    {
      icon: Hammer,
      title: "Construction",
      description: "Delivering high-quality construction solutions with precision, durability, and innovative techniques to bring every project to life.",
      details: "From foundations to finishing, our construction teams deliver with precision and safety. We manage timelines, coordinate vendors, and implement QA at each stage to keep costs under control without compromising durability."
    },
    {
      icon: Building2,
      title: "Restoration",
      description: "Reviving and reinforcing existing structures with expert restoration methods that ensure safety, strength, and long-lasting beauty.",
      details: "We assess structural wear, identify root causes (water ingress, thermal cycling, material fatigue), and restore with industry-grade methods—crack injection, rebar treatment, surface prep, protective coatings—so the structure lasts longer."
    },
    {
      icon: Droplet,
      title: "Waterproofing",
      description: "We bring the best out of the products we use. Waterproofing that puts your mind at ease!.",
      details: "Our waterproofing covers basements, roofs, expansion joints, and wet areas. We select membranes/chemistries based on site conditions and apply with strict adhesion and curing controls to prevent future seepage and mold."
    },
  ];

  // auto-slide partners
  useEffect(() => {
    const total = Math.ceil(partners.length / 3);
    const id = setInterval(() => setCurrentPartner((p) => (p + 1) % total), 2400);
    return () => clearInterval(id);
  }, [partners.length]);

  // matchMedia for mobile/desktop toggles (used for parallax)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const listener = (e: MediaQueryListEvent) => setIsMdUp(e.matches);
    setIsMdUp(mq.matches);
    mq.addEventListener?.('change', listener);
    return () => mq.removeEventListener?.('change', listener);
  }, []);

  // Scroll state + hero parallax
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 8);
      setShowTop(y > 320);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const val = Math.min(100, Math.max(0, (y / max) * 100));
      setScrollProgress(val);

      const p = isMdUp ? Math.min(24, y * 0.1) : 0;
      setHeroParallax(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMdUp]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = prev || '';
    }
    return () => { document.body.style.overflow = prev || ''; };
  }, [mobileOpen]);

  const nextPartners = () => setCurrentPartner((p) => (p + 1) % Math.ceil(partners.length / 3));
  const prevPartners = () => setCurrentPartner((p) => (p - 1 + Math.ceil(partners.length / 3)) % Math.ceil(partners.length / 3));
  const handleCall = () => (window.location.href = 'tel:+923342822561');
  const handleWhatsApp = () => window.open('https://wa.me/923342822561', '_blank');
  const handleLinkedIn = () => window.open('https://www.linkedin.com/in/constructivo-enterprises', '_blank');
  const totalSlides = Math.ceil(partners.length / 3);

  const openService = (s: Service) => {
    setModalTitle(s.title);
    setModalDetails(s.details);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white selection:bg-red-600/20 selection:text-red-700 antialiased">
      {/* Scroll progress bar */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${scrollProgress}%` }}
        transition={{ ease: 'easeOut', duration: 0.25 }}
        className="fixed top-0 left-0 h-1 z-[90] bg-gradient-to-r from-red-600 to-red-600"
      />

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur supports-[backdrop-filter]:bg-white/70 ${scrolled ? 'bg-white/95 shadow-lg' : 'bg-white/95 shadow'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 md:py-4">
            <Link to="/" className="inline-flex items-center gap-2">
              <motion.img
                whileHover={{ scale: 1.04 }}
                src="https://constructivoenterprises.com/wp-content/uploads/2022/04/cropped-CE-LOGO-FINAL.png"
                alt="Constructivo Enterprises"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center space-x-8">
              <motion.div whileHover={{ y: -2 }}>
                <Link to="/" className="text-red-600 font-semibold">Home</Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }}>
                <Link to="/about" className="text-gray-700 hover:text-red-600 font-medium transition-colors">About Us</Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }}>
                <Link to="/services" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Services</Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }}>
                <Link to="/recentprojects" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Recent Projects</Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }}>
                <Link to="/clients" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Our Clients</Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }}>
                <Link to="/contact" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Contact Us</Link>
              </motion.div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCall}
                className="relative overflow-hidden group bg-red-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-red-700 transition-all duration-200 hover:scale-[1.03] flex items-center gap-2 shadow-md"
              >
                <span className="absolute inset-0 translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700 bg-white/20" />
                <Phone size={16} />
                <span className="hidden sm:inline">Call Now</span>
              </button>

              {/* Mobile hamburger */}
              <button
                className="md:hidden ml-1 inline-flex items-center justify-center rounded-lg p-2 hover:bg-gray-100 transition"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((s) => !s)}
              >
                <div className="relative w-6 h-6">
                  <span className={`absolute left-0 top-1 block h-0.5 w-6 bg-gray-800 transition ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                  <span className={`absolute left-0 top-2.5 block h-0.5 w-6 bg-gray-800 transition ${mobileOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`absolute left-0 top-[22px] block h-0.5 w-6 bg-gray-800 transition ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu – FULL SCREEN overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] md:hidden"
            >
              <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
              <motion.nav
                initial={{ y: -10, opacity: 0.98 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0.98 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="absolute inset-0 bg-white h-[100dvh] overflow-y-auto"
                style={{ height: '100dvh' }} // fallback for older browsers
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                  <Link to="/" onClick={() => setMobileOpen(false)} className="inline-flex items-center">
                    <img
                      src="https://constructivoenterprises.com/wp-content/uploads/2022/04/cropped-CE-LOGO-FINAL.png"
                      alt="Constructivo Enterprises"
                      className="h-10 w-auto object-contain"
                    />
                  </Link>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg p-2 hover:bg-gray-100"
                    aria-label="Close menu"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24">
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>

                <div className="px-4 py-6">
                  <ul className="space-y-2 text-lg">
                    <li><Link to="/" onClick={() => setMobileOpen(false)} className="block px-3 py-3 rounded-lg font-semibold text-gray-900 hover:bg-red-50 hover:text-red-600">Home</Link></li>
                    <li><Link to="/about" onClick={() => setMobileOpen(false)} className="block px-3 py-3 rounded-lg text-gray-800 hover:bg-red-50 hover:text-red-600">About Us</Link></li>
                    <li><Link to="/services" onClick={() => setMobileOpen(false)} className="block px-3 py-3 rounded-lg text-gray-800 hover:bg-red-50 hover:text-red-600">Services</Link></li>
                    <li><Link to="/recentprojects" onClick={() => setMobileOpen(false)} className="block px-3 py-3 rounded-lg text-gray-800 hover:bg-red-50 hover:text-red-600">Recent Projects</Link></li>
                    <li><Link to="/clients" onClick={() => setMobileOpen(false)} className="block px-3 py-3 rounded-lg text-gray-800 hover:bg-red-50 hover:text-red-600">Our Clients</Link></li>
                    <li><Link to="/contact" onClick={() => setMobileOpen(false)} className="block px-3 py-3 rounded-lg text-gray-800 hover:bg-red-50 hover:text-red-600">Contact Us</Link></li>
                  </ul>

                  <div className="mt-6 flex flex-col gap-3">
                    <button
                      onClick={() => { window.location.href = 'tel:+923342822561'; setMobileOpen(false); }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 text-white px-4 py-3 font-semibold hover:bg-red-700 transition-colors"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.11 5.18 2 2 0 0 1 5.11 3h3a2 2 0 0 1 2 1.72c.12.81.32 1.6.59 2.34a2 2 0 0 1-.45 2.11L9.09 10.91a16 16 0 0 0 4 4l1.74-1.16a2 2 0 0 1 2.11-.45c.74.27 1.53.47 2.34.59A2 2 0 0 1 22 16.92z" fill="currentColor"/></svg>
                      Call Now
                    </button>
                  </div>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO — full height like before */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        {/* make the inner container FULL SCREEN height */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[100dvh] grid md:grid-cols-2 gap-10 items-center py-10 md:py-0" style={{ minHeight: '100dvh' }}>
          {/* soft glows */}
          <motion.div
            initial={{ opacity: 0.2, scale: 0.9 }}
            animate={{ opacity: 0.35, scale: 1 }}
            transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse' }}
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-red-600/20 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0.12, y: 10 }}
            animate={{ opacity: 0.2, y: -10 }}
            transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-red-500/10 blur-3xl"
          />

          {/* text */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <motion.p variants={reveal} custom={0} className="text-xs sm:text-sm uppercase tracking-wider text-red-400 font-semibold mb-3">
              Your partner for construction services!
            </motion.p>
            <motion.h1 variants={reveal} custom={1} className="text-[28px] leading-8 sm:text-4xl md:text-5xl font-bold md:leading-tight mb-4 md:mb-6">
              Where We Build Your Visions
            </motion.h1>
            <motion.p variants={reveal} custom={2} className="text-base sm:text-lg text-gray-300 mb-6 md:mb-8">
              Are you working on a construction project? Hiring experts for waterproofing, insulation, or specialty product application is just as important as picking the right products. We deliver flawless execution and 100% satisfaction.
            </motion.p>
            <motion.div variants={reveal} custom={3} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button className="relative overflow-hidden group bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-red-700 transition-all duration-200 hover:scale-[1.02] shadow-lg w-full sm:w-auto">
                <span className="absolute inset-0 translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700 bg-white/15" />
                Get Free Quote
              </button>
              <button
                onClick={handleCall}
                className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Phone size={20} />
                Call Us Today
              </button>
            </motion.div>
          </motion.div>

          {/* image */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="w-full rounded-2xl shadow-2xl ring-1 ring-white/10 overflow-hidden h-[260px] sm:h-[360px] md:h-[520px]">
              <motion.img
                style={{ transform: `translateY(${heroParallax}px)` }}
                whileHover={{ rotate: isMdUp ? -0.5 : 0, scale: isMdUp ? 1.01 : 1 }}
                transition={easeSpring}
                src="https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-3-1.png"
                alt="Constructivo project showcase"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Services</h2>
            <div className="mx-auto mb-4 h-1.5 w-20 bg-red-600 rounded-full" />
            <p className="text-lg text-gray-600">Expert construction services with the best design and construction practices</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.button
                key={index}
                type="button"
                onClick={() => openService(service)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
                whileHover={{ scale: 1.03 }}
                className="group relative text-left bg-gray-50 p-6 rounded-lg border border-gray-100 hover:shadow-lg transition-all duration-200 focus:outline-none"
              >
                <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="text-red-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-red-600">
                  Learn more <ExternalLink size={16} />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Recent Projects</h2>
            <div className="mx-auto mb-4 h-1.5 w-20 bg-red-600 rounded-full" />
            <p className="text-lg text-gray-600">
              Highlights from our recent construction projects across Pakistan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.slice(0, 4).map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden 
                     transition-transform duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="h-64 w-full">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4 text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors duration-300">
                    {project.name}
                  </h3>
                  <p className="text-red-600 text-sm mb-1">{project.service}</p>
                  <p className="text-gray-600 text-sm">{project.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients carousel */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Trusted Partners</h2>
            <p className="text-lg text-gray-600">
              We work with leading companies across Pakistan who trust our expertise and quality
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentPartner * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(partners.length / 3) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0 px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {partners.slice(slideIndex * 3, slideIndex * 3 + 3).map((partner, index) => (
                        <div
                          key={index}
                          className="bg-white border border-gray-200 p-8 rounded-lg flex items-center justify-center h-48 hover:shadow-md transition-shadow"
                        >
                          <img
                            src={partner.url}
                            alt={partner.name}
                            className="max-h-32 max-w-full object-contain"
                            onError={(e) => {
                              e.currentTarget.src =
                                'https://images.pexels.com/photos/209274/pexels-photo-209274.jpeg?auto=compress&cs=tinysrgb&w=200';
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevPartners}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow z-10"
              aria-label="Previous partners"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <button
              onClick={nextPartners}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow z-10"
              aria-label="Next partners"
            >
              <ChevronRight size={20} className="text-gray-600" />
            </button>
          </div>

          <div className="flex justify-center items-center mt-8 space-x-3">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPartner(i)}
                className={`rounded-full transition-all duration-300 ${i === currentPartner ? 'w-6 h-2.5 bg-red-600' : 'w-2.5 h-2.5 bg-gray-300'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
          <div>
            {/* White chip behind logo to ensure visibility */}
            <div className="inline-flex items-center bg-white rounded-md p-2 shadow mb-4">
              <img
                src="https://constructivoenterprises.com/wp-content/uploads/2022/04/cropped-CE-LOGO-FINAL.png"
                alt="Constructivo Enterprises"
                className="h-10 md:h-14 w-auto object-contain"
              />
            </div>
            <p className="text-gray-400">
              We provide expert construction solutions to make your vision a reality.
            </p>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-red-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-red-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-red-400 transition-colors">Services</Link></li>
              <li><Link to="/recentprojects" className="hover:text-red-400 transition-colors">Recent Projects</Link></li>
              <li><Link to="/clients" className="hover:text-red-400 transition-colors">Our Clients</Link></li>
              <li><Link to="/contact" className="hover:text-red-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Phone size={16} /> +92 334 282 2561</li>
              <li className="flex items-center gap-2"><Mail size={16} /> info@constructivoenterprises.com</li>
              <li className="flex items-center gap-2"><MapPin size={16} /> Karachi, Pakistan</li>
            </ul>
            <div className="flex items-center gap-4 mt-4">
              <button onClick={handleWhatsApp} className="p-2 bg-green-600 rounded-full hover:bg-green-700 transition-colors" aria-label="WhatsApp">
                <MessageCircle size={18} />
              </button>
              <button onClick={handleLinkedIn} className="p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Find us</h4>
            <div className="rounded-xl overflow-hidden border border-gray-800 bg-gray-800/40">
              <iframe
                title="Constructivo Enterprises Location"
                src="https://www.google.com/maps?q=Karachi%20Pakistan&z=12&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-64 md:h-56"
                aria-label="Google Map showing our location"
              />
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Karachi%20Pakistan"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-3 text-sm text-red-400 hover:text-red-300"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>

        <div className="bg-gray-800 text-center py-4 text-gray-400 text-sm border-t border-gray-700">
          © {new Date().getFullYear()} Constructivo Enterprises. All rights reserved.
        </div>
      </footer>

      {/* Scroll to top */}
      {showTop && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700 transition-colors"
          aria-label="Scroll to top"
        >
          ↑
        </motion.button>
      )}

      {/* MODAL mount */}
      <ServiceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        details={modalDetails}
      />
    </div>
  );
}
