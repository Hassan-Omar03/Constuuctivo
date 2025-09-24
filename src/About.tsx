import React, { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Linkedin,
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut', delay: i * 0.06 }
  })
};

export default function About() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [heroParallax, setHeroParallax] = useState(0);

  // NEW: mobile menu
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 8);
      setShowTop(y > 320);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const val = Math.min(100, Math.max(0, (y / max) * 100));
      setScrollProgress(val);
      setHeroParallax(Math.min(30, y * 0.12));
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // NEW: lock background scroll when mobile menu is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = prev || '';
    return () => { document.body.style.overflow = prev || ''; };
  }, [mobileOpen]);

  const handleCall = () => (window.location.href = 'tel:+923342822561');
  const handleWhatsApp = () => window.open('https://wa.me/923342822561', '_blank');
  const handleLinkedIn = () => window.open('https://www.linkedin.com/in/constructivo-enterprises', '_blank');

  const offers = [
    {
      title: "We Provide Timely Solutions And Services",
      img: "https://constructivoenterprises.com/wp-content/uploads/2022/05/pocket-watch-time-sand-3156771-1024x682.jpg",
      details:
        "Time-sensitive projects need quick, correct execution. Our teams mobilize fast, coordinate vendors, and deliver with predictable timelines so your site stays on schedule."
    },
    {
      title: "We Provide Proposals With Proper Estimates And Schematics",
      img: "https://constructivoenterprises.com/wp-content/uploads/2022/05/measurement-ruler-unit-6809278.jpg",
      details:
        "You get clear BOQs, material breakdowns, and method statements. Our drawings/markups reduce ambiguity and help stakeholders agree on the exact scope early."
    },
    {
      title: "We Inspect In The Most Detailed Way Possible",
      img: "https://constructivoenterprises.com/wp-content/uploads/2022/05/buildings-city-architecture-4917447.jpg",
      details:
        "From substrate readiness to curing windows—our checklists catch the small things that cause big issues. We document every step for traceability and QA."
    },
    {
      title:
        "We Enhance Your Time Productivity, Making It Easier For You To Meet Your Deadlines.",
      img: "https://constructivoenterprises.com/wp-content/uploads/2022/05/meeting-time-management-5331971.jpg",
      details:
        "Single-window coordination, fewer reworks, and expert sequencing boost productivity. You focus on the big picture while we make the details flow."
    }
  ];

  const [openSet, setOpenSet] = useState<Set<number>>(new Set());
  const toggle = (idx: number) =>
    setOpenSet(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });

  return (
    <div className="min-h-screen bg-white selection:bg-red-600/20 selection:text-red-700 antialiased">
      {/* Scroll progress bar */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${scrollProgress}%` }}
        transition={{ ease: 'easeOut', duration: 0.25 }}
        className="fixed top-0 left-0 h-1 z-[90] bg-gradient-to-r from-red-600 to-red-600"
      />

      {/* NAVBAR */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur supports-[backdrop-filter]:bg-white/70 ${
          scrolled ? 'bg-white/95 shadow-lg' : 'bg-white/95 shadow'
        }`}
      >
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
            <div className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Home</Link>
              <Link to="/about" className="text-red-600 font-semibold">About Us</Link>
              <Link to="/services" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Services</Link>
              <Link to="/recentprojects" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Recent Projects</Link>
              <Link to="/clients" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Our Clients</Link>
              <Link to="/contact" className="hover:text-red-600 transition-colors">Contact Us</Link>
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
                onClick={() => setMobileOpen(s => !s)}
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
                style={{ height: '100dvh' }}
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

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <motion.p variants={reveal} custom={0} className="text-sm uppercase tracking-wider text-red-400 font-semibold mb-3">
              Get to know us
            </motion.p>
            <motion.h1 variants={reveal} custom={1} className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              About Constructivo Enterprises
            </motion.h1>
            <motion.p variants={reveal} custom={2} className="text-lg text-gray-300 mb-8">
              We bring technical excellence to waterproofing, restoration, and construction services—backed by years of experience and a commitment to doing things the right way.
            </motion.p>
          </motion.div>

          <div className="relative">
            <img
              style={{ transform: `translateY(${heroParallax}px)` }}
              src="https://constructivoenterprises.com/wp-content/uploads/2022/04/CE-LOGO.jpg"
              alt="Our Story"
              className="w-full h-auto rounded-2xl shadow-2xl ring-1 ring-white/10 object-cover"
            />
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="relative py-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0.15, scale: 0.9 }}
          animate={{ opacity: 0.25, scale: 1 }}
          transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse' }}
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-red-100 blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0.12, y: 10 }}
          animate={{ opacity: 0.2, y: -10 }}
          transition={{ duration: 7, repeat: Infinity, repeatType: 'reverse' }}
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-red-50 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Story</h2>
            <div className="mt-3 h-1.5 w-20 bg-red-600 rounded-full" />
          </div>
          <p className="mt-6 max-w-4xl text-lg text-gray-600">
            Erecting large structures and completing big projects is an amazing feat. But when it comes to chemical
            products and their applications, people seldom have the expertise. <span className="font-semibold text-gray-800">We do.</span>
            We read your drawings the way only experts can—bringing technical depth to waterproofing, restoration, and construction.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Technical Support',
              'Product and Service Guidance',
              'Best Possible Rates',
              'Long Term Business Relationship'
            ].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="flex items-start gap-3 bg-white/70 backdrop-blur-sm border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <CheckCircle2 className="text-green-600 mt-0.5" size={22} />
                <p className="text-gray-800 font-semibold">{item}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { k: '10+', v: 'Years Expertise' },
              { k: '100+', v: 'Projects' },
              { k: '0%', v: 'Leak Tolerance' },
              { k: '24/7', v: 'Support' }
            ].map((b, i) => (
              <motion.div
                key={b.v}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.2 + i * 0.05 }}
                className="rounded-xl border border-gray-100 bg-gray-50 p-5 text-center"
              >
                <div className="text-2xl font-extrabold text-gray-900">{b.k}</div>
                <div className="text-sm text-gray-600">{b.v}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER — interactive */}
      <section id="services" className="relative py-20 overflow-hidden bg-gradient-to-b from-white to-gray-50">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">What We Offer</h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="mt-3 h-1.5 bg-red-600 rounded-full"
            />
            <p className="mt-4 max-w-3xl text-gray-600">
              We offer something that no one else does; a trustworthy bond with all the experience and technical knowledge you need.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offers.map((o, i) => {
              const isOpen = openSet.has(i);
              return (
                <motion.article
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-xl"
                >
                  <motion.div whileHover={{ scale: 1.03 }} className="relative h-56 w-full overflow-hidden">
                    <img src={o.img} alt={o.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
                  </motion.div>
                  <div className="p-6">
                    <h3 className="text-lg md:text-xl font-extrabold text-gray-900">{o.title}</h3>
                    <button
                      onClick={() => toggle(i)}
                      className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors"
                    >
                      {isOpen ? <>Hide <ChevronUp size={18} /></> : <>Learn more <ChevronDown size={18} /></>}
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 text-gray-600">{o.details}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FREE CONSULTATION CTA */}
      <section id="contact" className="relative isolate overflow-hidden py-24 mb-4">
        <motion.div
          initial={{ scale: 1.05, opacity: 0.85 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            backgroundImage:
              "url('https://constructivoenterprises.com/wp-content/uploads/2022/05/buildings-city-architecture-4917447.jpg')",
          }}
          className="absolute inset-0 bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        <motion.div
          initial={{ opacity: 0.15, y: 20 }}
          animate={{ opacity: 0.25, y: 0 }}
          transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse' }}
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-[38rem] rounded-full bg-red-600/20 blur-3xl"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-sm uppercase tracking-widest text-red-300 font-semibold"
          >
            Let’s talk
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-2 text-3xl md:text-5xl font-extrabold leading-tight"
          >
            Why Miss A Free Consultation? It’s Literally Free!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-5 text-lg text-gray-200 max-w-3xl mx-auto"
          >
            Let us give you our expert opinion about your project and a proper working estimate.
            You’ll want us on your side.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={handleCall}
              className="relative overflow-hidden group bg-white text-red-600 font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-gray-100 transition-all hover:scale-[1.02]"
            >
              <span className="absolute inset-0 translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700 bg-white/40" />
              Call Now
            </button>
            <a
              href="https://wa.me/923342822561"
              target="_blank"
              rel="noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all hover:scale-[1.02]"
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* FOOTER (white chip behind logo for contrast) */}
      <footer id="contact" className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="inline-flex items-center bg-white rounded-md p-2 shadow mb-4">
              <img
                src="https://constructivoenterprises.com/wp-content/uploads/2022/04/cropped-CE-LOGO-FINAL.png"
                alt="Constructivo Enterprises"
                className="h-10 md:h-14 w-auto object-contain"
              />
            </div>
            <p className="text-gray-400">
              We provide expert construction solutions to make your vision a
              reality.
            </p>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-red-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-red-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-red-400 transition-colors">Services</Link></li>
              <li><Link to="/recentprojects" className="hover:text-red-400 transition-colors">Recent Projects</Link></li>
              <li><Link to="/clients" className="hover:text-red-400 transition-colors">Clients</Link></li>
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
              <button
                onClick={handleWhatsApp}
                className="p-2 bg-green-600 rounded-full hover:bg-green-700 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </button>
              <button
                onClick={handleLinkedIn}
                className="p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </button>
            </div>
          </div>

          {/* Map column */}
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
          © {new Date().getFullYear()} Constructivo Enterprises. All rights
          reserved.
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
    </div>
  );
}
