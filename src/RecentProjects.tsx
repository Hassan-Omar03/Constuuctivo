import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Linkedin,
  MapPin as Pin,
  Layers,
  Droplet,
  Hammer
} from "lucide-react";

export default function RecentProjects() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [filter, setFilter] = useState<"All" | "Waterproofing" | "Restoration" | "Protective Coating">("All");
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
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // NEW: lock background scroll when mobile menu is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = prev || "";
    return () => { document.body.style.overflow = prev || ""; };
  }, [mobileOpen]);

  const handleCall = () => (window.location.href = "tel:+923342822561");
  const handleWhatsApp = () => window.open("https://wa.me/923342822561", "_blank");
  const handleLinkedIn = () => window.open("https://www.linkedin.com/in/constructivo-enterprises", "_blank");

  // ---- Project Data ----
  const projects = [
    { name: "Paragon Golf View Apartments (PGA)", service: "Basement Water Proofing", category: "Waterproofing", location: "Bahria Town Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Picture2.jpg" },
    { name: "Grove Residency", service: "Water Proofing", category: "Waterproofing", location: "Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-4.png" },
    { name: "Marquee Mezzanine", service: "Water Proofing", category: "Waterproofing", location: "Nooriabad Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-9.png" },
    { name: "Cotton Empire Industry", service: "Water Proofing", category: "Waterproofing", location: "Bahria Town Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-2-2.png" },
    { name: "RCS", service: "Restoration & Water Proofing", category: "Restoration", location: "Bahria Town Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/rcs.jpg" },
    { name: "Siddique Sons Denim Dynasty", service: "Protective Coating", category: "Protective Coating", location: "Karachi - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/05/Untitled-design-3-2.png" },
    { name: "Zaman Textile Mills (Pvt) Ltd", service: "Restoration & Water Proofing", category: "Restoration", location: "Kotri, Sindh - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-5.png" },
    { name: "Royal Swiss Hotel", service: "Restoration & Water Proofing", category: "Restoration", location: "Lahore - Pakistan", image: "https://constructivoenterprises.com/wp-content/uploads/2022/06/Untitled-design-6.png" }
  ] as const;

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter(p => p.category === filter);
  }, [filter, projects]);

  return (
    <div className="min-h-screen bg-white selection:bg-red-600/20 selection:text-red-700 antialiased">
      {/* Scroll progress bar */}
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
              <Link to="/services" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Services</Link>
              <Link to="/recentprojects" className="text-red-600 font-semibold">Recent Projects</Link>
              <Link to="/clients" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Our Clients</Link>
              <Link to="/contact" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Contact Us</Link>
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
                      onClick={() => { window.location.href = "tel:+923342822561"; setMobileOpen(false); }}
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
      <section className="relative h-[60vh] md:h-[68vh] flex items-center justify-center text-white overflow-hidden">
        <motion.div
          initial={{ scale: 1.06, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{
            backgroundImage: "url('https://constructivoenterprises.com/wp-content/uploads/2022/05/buildings-city-architecture-4917447.jpg')",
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
            Built with precision
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl md:text-6xl font-extrabold"
          >
            Recent Projects
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-4 max-w-2xl mx-auto text-gray-200"
          >
            Highlights from our waterproofing, restoration, and protective coating work across Pakistan.
          </motion.p>
        </div>
      </section>

      {/* FILTERS */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {(["All", "Waterproofing", "Restoration", "Protective Coating"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full border transition-all ${
                  filter === f
                    ? "bg-red-600 text-white border-red-600 shadow"
                    : "bg-white text-gray-700 border-gray-200 hover:border-red-300 hover:text-red-600"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT GRID */}
      <section className="pb-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {filtered.map((p, idx) => (
                <motion.article
                  key={p.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: (idx % 6) * 0.03 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-xl"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <motion.img
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
                    {/* Category chip */}
                    <div className="absolute top-3 left-3 flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-full bg-white/90 text-gray-800">
                      {p.category === "Waterproofing" && <Droplet size={14} className="text-red-600" />}
                      {p.category === "Restoration" && <Hammer size={14} className="text-red-600" />}
                      {p.category === "Protective Coating" && <Layers size={14} className="text-red-600" />}
                      {p.category}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-extrabold text-gray-900">{p.name}</h3>
                    <p className="text-red-600 text-sm mt-1">{p.service}</p>
                    <p className="flex items-center gap-1.5 text-gray-600 text-sm mt-1">
                      <Pin size={14} /> {p.location}
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* FOOTER (same settings as other pages – white chip behind logo) */}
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
