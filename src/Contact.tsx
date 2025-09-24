import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Linkedin,
  SendHorizonal,
  Clock4,
  ShieldCheck,
} from "lucide-react";

/* ---------- EmailJS config (yours) ---------- */
const SERVICE_ID  = "A1g67234dsry";
const TEMPLATE_ID = "template_h03a6po";
const PUBLIC_KEY  = "jzOpbnhLPQOnn9azR";

/* ---------- shared animations ---------- */
const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.06 },
  }),
};

export default function Contact() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  // NEW: mobile menu
  const [mobileOpen, setMobileOpen] = useState(false);

  // form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email.";
    if (!form.subject.trim()) e.subject = "Tell us what this is about.";
    if (form.message.trim().length < 10)
      e.message = "A few more details will help (min. 10 chars).";
    return e;
  }, [form]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 8);
      setShowTop(y > 320);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(Math.min(100, Math.max(0, (y / max) * 100)));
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
  const handleWhatsApp = () =>
    window.open("https://wa.me/923342822561", "_blank");
  const handleLinkedIn = () =>
    window.open("https://www.linkedin.com/in/constructivo-enterprises", "_blank");
  const handleMailClick = () =>
    (window.location.href =
      "mailto:info@constructivoenterprises.com?subject=Project%20Inquiry");

  /* ---------- EmailJS submit ---------- */
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errors).length) return;

    try {
      setIsSubmitting(true);
      const params = {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      };
      const res = await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, PUBLIC_KEY);
      if (res.status !== 200) throw new Error(`EmailJS status ${res.status}`);

      window.alert("✅ Message sent successfully! We’ll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTouched({});
    } catch (err) {
      console.error("EmailJS error:", err);
      window.alert("❌ Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-red-600/20 selection:text-red-700 antialiased">
      {/* progress bar */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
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
              <Link to="/recentprojects" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Recent Projects</Link>
              <Link to="/clients" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Our Clients</Link>
              <Link to="/contact" className="text-red-600 font-semibold">Contact Us</Link>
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
      <section className="relative h-[56vh] md:h-[64vh] text-white">
        <motion.img
          initial={{ scale: 1.06, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Get in Touch"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
          <div>
            <motion.p
              variants={reveal}
              custom={0}
              initial="hidden"
              animate="show"
              className="uppercase tracking-wider text-red-300 font-semibold"
            >
              Get in Touch
            </motion.p>
            <motion.h1
              variants={reveal}
              custom={1}
              initial="hidden"
              animate="show"
              className="text-4xl md:text-5xl font-extrabold leading-tight max-w-3xl"
            >
              Let’s talk about your next project
            </motion.h1>
            <motion.p
              variants={reveal}
              custom={2}
              initial="hidden"
              animate="show"
              className="mt-4 text-gray-200 max-w-2xl"
            >
              Still unsure about any service? Want a personal quote? Or just
              some guidance about your project? Reach out using the details
              below, or send us a message — we’re all ears.
            </motion.p>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-6 md:p-8"
          >
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
              Send Us A Message
            </h2>
            <div className="mt-2 h-1.5 w-16 bg-red-600 rounded-full" />

            <form onSubmit={submit} className="mt-6 space-y-4">
              {[
                { id: "name", label: "Name", type: "text" },
                { id: "email", label: "Email", type: "email" },
                { id: "subject", label: "Subject", type: "text" },
              ].map((f) => (
                <div key={f.id} className="space-y-1.5">
                  <label htmlFor={f.id} className="block text-sm font-medium text-gray-700">
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    value={(form as any)[f.id]}
                    onChange={(e) => setForm((prev) => ({ ...prev, [f.id]: e.target.value }))}
                    onBlur={() => setTouched((t) => ({ ...t, [f.id]: true }))}
                    className={`w-full rounded-lg border px-4 py-3 outline-none transition-all
                      ${
                        touched[f.id] && (errors as any)[f.id]
                          ? "border-red-400 focus:ring-2 focus:ring-red-200"
                          : "border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                      } bg-gray-50`}
                    placeholder={f.label}
                    autoComplete={f.id === "email" ? "email" : "on"}
                  />
                  {touched[f.id] && (errors as any)[f.id] && (
                    <p className="text-xs text-red-600">{(errors as any)[f.id]}</p>
                  )}
                </div>
              ))}

              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                  className={`w-full rounded-lg border px-4 py-3 outline-none transition-all
                    ${
                      touched.message && errors.message
                        ? "border-red-400 focus:ring-2 focus:ring-red-200"
                        : "border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                    } bg-gray-50`}
                  placeholder="Write your message here…"
                />
                {touched.message && errors.message && (
                  <p className="text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold shadow transition-colors
                    ${
                      isSubmitting
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-red-600 text-white hover:bg-red-700"
                    }`}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <SendHorizonal size={18} />}
                </motion.button>
              </div>

              <div className="flex flex-wrap gap-6 pt-4 text-sm text-gray-600">
                <span className="inline-flex items-center gap-2">
                  <Clock4 className="text-red-600" size={16} />
                  Response within 24 hours
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="text-red-600" size={16} />
                  Your info stays private
                </span>
              </div>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-6 md:p-8">
              <h3 className="text-2xl font-extrabold text-gray-900">Contact Info</h3>
              <div className="mt-2 h-1.5 w-16 bg-red-600 rounded-full" />
              <div className="mt-6 grid sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-red-50">
                    <Phone className="text-red-600" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Call Us</p>
                    <button onClick={handleCall} className="text-gray-600 hover:text-red-600 transition-colors">
                      +92 334 2822 561
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-red-50">
                    <Mail className="text-red-600" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Our Email</p>
                    <button onClick={handleMailClick} className="text-gray-600 hover:text-red-600 transition-colors">
                      info@constructivoenterprises.com
                    </button>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="pt-6">
                <p className="text-lg font-bold text-gray-900 mb-3">Follow Us</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleLinkedIn}
                    className="h-10 w-10 rounded-full bg-red-600 text-white grid place-items-center hover:bg-red-700 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </button>
                  <button
                    onClick={handleWhatsApp}
                    className="h-10 w-10 rounded-full bg-gray-900 text-white grid place-items-center hover:bg-gray-800 transition-colors"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-2">
              <iframe
                title="Constructivo Enterprises Location"
                className="w-full h-64 rounded-xl"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=18C%20Street%205%20Badar%20Commercial%20DHA%20Phase%205%20Karachi%2075500&output=embed"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FREE CONSULTATION CTA */}
      <section id="contact" className="relative isolate overflow-hidden py-24 mb-4">
        <motion.div
          initial={{ scale: 1.05, opacity: 0.85 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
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
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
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
            Let us give you our expert opinion about your project and a proper
            working estimate. You’ll want us on your side.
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
              <button onClick={handleWhatsApp} className="p-2 bg-green-600 rounded-full hover:bg-green-700 transition-colors">
                <MessageCircle size={18} />
              </button>
              <button onClick={handleLinkedIn} className="p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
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
        >
          ↑
        </motion.button>
      )}
    </div>
  );
}
