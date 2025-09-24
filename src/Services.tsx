import React, { useEffect, useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Linkedin,
  Hammer,
  Wrench,
  Droplet,
  Layers,
  Building2,
  Shield
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function Services() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  // NEW: mobile menu open/close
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
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // NEW: lock body scroll when mobile menu is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = prev || "";
    return () => { document.body.style.overflow = prev || ""; };
  }, [mobileOpen]);

  const handleCall = () => (window.location.href = "tel:+923342822561");
  const handleWhatsApp = () => window.open("https://wa.me/923342822561", "_blank");
  const handleLinkedIn = () =>
    window.open("https://www.linkedin.com/in/constructivo-enterprises", "_blank");

  const primaryServices = [
    {
      title: "Timely Solution and Services",
      desc: "Time is money. We take your and our time seriously!"
    },
    {
      title: "Thorough Proposals and Schematics",
      desc: "We provide you with all the information you need when you come to us."
    },
    {
      title: "Detailed Working Principle",
      desc: "No matter what kind of project you have, we work on it with utmost care and diligence!"
    },
    {
      title: "Boosting your Productivity",
      desc: "Our plans will save you time and help you meet your targets in time!"
    }
  ];

  const specializations = [
    {
      icon: <Hammer size={28} className="text-red-600" />,
      title: "Construction",
      desc: "Delivering high-quality construction solutions with precision, durability, and innovative techniques to bring every project to life."
    },
    {
      icon: <Building2 size={28} className="text-red-600" />,
      title: "Restoration",
      desc: "Reviving and reinforcing existing structures with expert restoration methods that ensure safety, strength, and long-lasting beauty."
    },
    {
      icon: <Layers size={28} className="text-red-600" />,
      title: "Waterproofing",
      desc: "Our insulation system expertise is unmatched. You can count on it blindly."
    },
    {
      icon: <Droplet size={28} className="text-red-600" />,
      title: "Concrete Restoration",
      desc: "We bring the best out of the products we use. Waterproofing that puts your mind at ease!."
    },
    {
      icon: <Wrench size={28} className="text-red-600" />,
      title: "Grouting",
      desc: "Our grouting services speak for themselves. Quality always comes before words."
    },
    {
      icon: <Layers size={28} className="text-red-600" />,
      title: "Tile & Natural Stone Laying",
      desc: "Tiles and natural stones have their own grace—we lay them meticulously."
    }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-red-600/20 selection:text-red-700 antialiased">
      {/* Scroll progress */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${scrollProgress}%` }}
        transition={{ ease: "easeOut", duration: 0.25 }}
        className="fixed top-0 left-0 h-1 z-[90] bg-gradient-to-r from-red-600 to-red-600"
      />

      {/* NAVBAR */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur supports-[backdrop-filter]:bg-white/70 ${
          scrolled ? "bg-white/95 shadow-lg" : "bg-white/95 shadow"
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
              <Link to="/about" className="text-gray-700 hover:text-red-600 font-medium transition-colors">About Us</Link>
              <Link to="/services" className="text-red-600 font-semibold">Services</Link>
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
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="absolute inset-0 bg-white h-[100dvh] overflow-y-auto"
                style={{ height: "100dvh" }}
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
                      <Phone size={18} />
                      Call Now
                    </button>
                  </div>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO (eye-catching) */}
      <section className="relative h-[62vh] md:h-[70vh] flex items-center justify-center text-white overflow-hidden">
        <motion.div
          initial={{ scale: 1.06, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920&auto=format&fit=crop')"
          }}
          className="absolute inset-0 bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/50" />
        <motion.div
          initial={{ opacity: 0.15, y: 10 }}
          animate={{ opacity: 0.25, y: -10 }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-[38rem] rounded-full bg-red-600/25 blur-3xl"
        />
        <div className="relative text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-sm uppercase tracking-widest text-red-200 font-semibold"
          >
            What we do
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl md:text-6xl font-extrabold"
          >
            Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-4 max-w-2xl mx-auto text-gray-200"
          >
            Guidance, application expertise, and flawless execution across waterproofing,
            insulation, restoration, anchoring, grouting, and more.
          </motion.p>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Services</h2>
          <div className="mt-3 h-1.5 w-20 bg-red-600 rounded-full" />
          <p className="mt-4 text-gray-600 max-w-3xl">
            Our primary services include providing guidance and expertise in application of chemical products used in construction projects. Waterproofing? Insulation systems? Concrete technologies? Anchoring? Grouting? You name it and we will do it!
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {primaryServices.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="relative rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-xl p-6"
              >
                <span className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:translate-x-[120%] transition-transform duration-1000 rounded-xl" />
                <div className="text-2xl font-extrabold text-red-600 mb-3">
                  {String(i + 1).padStart(2, "0")}.
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR SPECIALIZATION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Specialization</h2>
          <div className="mt-3 h-1.5 w-20 bg-red-600 rounded-full" />
          <p className="mt-4 text-gray-600 max-w-3xl">
            Among our many services, we help you with your chemical product applications along with the best design and construction practices!
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {specializations.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white shadow-sm hover:shadow-xl p-6"
              >
                <div className="mb-4">{s.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </motion.div>
            ))}
          </div>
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
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700 transition-colors"
          aria-label="Scroll to top"
        >
          ↑
        </motion.button>
      )}
    </div>
  );
}
