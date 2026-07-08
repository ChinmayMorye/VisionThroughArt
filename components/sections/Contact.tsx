"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, Mail, ArrowRight, MousePointer } from "lucide-react";
import { staggerContainer, fadeUp, fadeLeft, fadeRight } from "@/lib/animations";
import RippleButton from "@/components/ui/RippleButton";
import BlobBackground from "@/components/ui/BlobBackground";

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// ─── Contact link helpers ────────────────────────────────────────────────────

/** WhatsApp deep-link: tries WhatsApp Desktop/app first, falls back to Web */
const WA_PHONE = "918291693835"; // country code + number, no +
const WA_MESSAGE = encodeURIComponent(
  "Hello,\nI got your contact from your portfolio website. I would like to connect with you regarding your services."
);
const WHATSAPP_URL = `https://wa.me/${WA_PHONE}?text=${WA_MESSAGE}`;

/** Gmail compose URL — opens Gmail compose window directly in the browser for every user */
const GMAIL_TO      = encodeURIComponent("drushtimorye25@gmail.com");
const GMAIL_SUBJECT = encodeURIComponent("Work Inquiry – Found You on Your Portfolio");
const GMAIL_BODY    = encodeURIComponent(
  "Hi Drushti,\n\nI hope this message finds you well.\n\nI came across your portfolio website and was truly impressed by your work. I am interested in discussing a potential collaboration or work opportunity with you.\n\nI would love to connect at your earliest convenience to explore how we can work together.\n\nLooking forward to hearing from you.\n\nWarm regards,"
);
const EMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${GMAIL_TO}&su=${GMAIL_SUBJECT}&body=${GMAIL_BODY}`;

/** Instagram – opens app on mobile, browser on desktop */
const INSTAGRAM_URL =
  "https://www.instagram.com/vision_through_art_25?utm_source=qr&igsh=bXYzMHk5ZHRwZDM2";

/** LinkedIn */
const LINKEDIN_URL = "https://www.linkedin.com/in/drushti-m-1133892bb/";

// ─────────────────────────────────────────────────────────────────────────────

const socialLinks = [
  {
    id: "contact-whatsapp",
    label: "WhatsApp",
    href: WHATSAPP_URL,
    icon: MessageCircle,
    color: "#25D366",
    bg: "#25D36618",
    description: "Chat directly",
  },
  {
    id: "contact-email",
    label: "Email",
    href: EMAIL_URL,
    icon: Mail,
    color: "#F26953",
    bg: "#F2695318",
    description: "Send me an email",
  },
  {
    id: "contact-instagram",
    label: "Instagram",
    href: INSTAGRAM_URL,
    icon: InstagramIcon,
    color: "#E1306C",
    bg: "#E1306C18",
    description: "Follow my creative journey",
  },
  {
    id: "contact-linkedin",
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: LinkedinIcon,
    color: "#0077B5",
    bg: "#0077B518",
    description: "Let's connect professionally",
  },
];


type SubmitStatus = "idle" | "loading" | "success";

// ── WhatsApp config ────────────────────────────────────────────────────────
const WA_FORM_PHONE = "918291693835";

const buildWAMessage = (name: string, email: string, message: string) =>
  `Hello,\n\nI found your portfolio website and would like to connect with you.\n\nName:\n${name}\n\nEmail:\n${email}\n\nMessage:\n${message}\n\nRegards,\n${name}`;
// ───────────────────────────────────────────────────────────────────────────

export default function Contact() {
  // ── Form state (controlled, never persisted) ──────────────────────────
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors]  = useState({ name: "", email: "", message: "" });
  const [status, setStatus]  = useState<SubmitStatus>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
    // Clear the specific error as the user types
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const next = { name: "", email: "", message: "" };
    let valid = true;
    if (!fields.name.trim()) {
      next.name = "Name is required."; valid = false;
    }
    if (!fields.email.trim()) {
      next.email = "Email is required."; valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      next.email = "Please enter a valid email address."; valid = false;
    }
    if (!fields.message.trim()) {
      next.message = "Message is required."; valid = false;
    }
    setErrors(next);
    return valid;
  };

  /** Opens WhatsApp with the pre-filled message, then resets the form */
  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    const waText = encodeURIComponent(buildWAMessage(fields.name, fields.email, fields.message));
    const waUrl  = `https://wa.me/${WA_FORM_PHONE}?text=${waText}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");

    // Reset form
    setFields({ name: "", email: "", message: "" });
    setErrors({ name: "", email: "", message: "" });
    setStatus("success");
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section
      id="contact"
      className="relative section-pad px-6 md:px-12 bg-gray-50/30 overflow-hidden"
    >
      <BlobBackground variant="section" />

      {/* Subtle Background Decorations inspired by VTA Logo */}
      {/* 1. Outlined Triangles */}
      <motion.div
        className="absolute top-16 right-[12%] w-16 h-16 pointer-events-none opacity-20 text-gray-300"
        animate={{ rotate: 360, y: [0, -12, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-1">
          <polygon points="50,15 90,85 10,85" />
        </svg>
      </motion.div>
      <motion.div
        className="absolute bottom-24 right-[45%] w-10 h-10 pointer-events-none opacity-15 text-coral-300"
        animate={{ rotate: -360, y: [0, 8, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-[1.5]">
          <polygon points="50,15 90,85 10,85" />
        </svg>
      </motion.div>

      {/* 2. Outlined Circles */}
      <motion.div
        className="absolute top-[30%] right-[5%] w-20 h-20 rounded-full border border-dashed border-cyan-200 pointer-events-none opacity-30"
        animate={{ rotate: 360, scale: [1, 1.06, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-16 left-[5%] w-24 h-24 rounded-full border border-gray-250 pointer-events-none opacity-40"
        animate={{ y: [0, -15, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 3. Tiny Dots Pattern */}
      <div className="absolute top-12 left-12 w-32 h-32 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#0BBDC6 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="absolute bottom-12 right-12 w-32 h-32 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#F26953 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* 4. Thin Abstract Bezier Lines */}
      <motion.div
        className="absolute bottom-[8%] left-[22%] w-36 h-12 pointer-events-none opacity-20 text-coral-400"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 100 40" className="w-full h-full stroke-current fill-none" strokeWidth="1">
          <path d="M0,20 C30,0 70,40 100,20" />
        </svg>
      </motion.div>

      {/* 5. Floating Cursor Arrow */}
      <motion.div
        className="absolute top-1/4 left-[8%] w-5 h-5 pointer-events-none opacity-20 text-cyan-400"
        animate={{ x: [-8, 8, -8], y: [-6, 6, -6], rotate: [12, 22, 12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <MousePointer className="w-full h-full fill-current" />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.p
            variants={fadeUp}
            className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            SAY HELLO!
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-black"
          >
            Let&apos;s <span className="gradient-text-coral">Connect</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-lg mt-4 max-w-xl mx-auto font-quicksand leading-relaxed"
          >
            Got a project in mind? Want to collaborate? Or just want to say hi? I&apos;d love to hear from you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-start">
          {/* Left: Social links */}
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="flex flex-col gap-6">
              <motion.p
                variants={fadeUp}
                className="text-2xl font-black font-raleway text-black"
              >
                Find Me Here 👋
              </motion.p>

              <div className="flex flex-col gap-4">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={link.id}
                      variants={fadeLeft}
                      href={link.href}
                      id={link.id}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-5 bg-white rounded-[24px] p-6 border border-gray-100/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300 ease-out hover:border-[#0BBDC6] hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(11,189,198,0.08)] group"
                    >
                      <div
                        className="w-12 h-12 rounded-[16px] flex items-center justify-center text-base font-black flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                        style={{ color: link.color, background: link.bg }}
                      >
                        <Icon size={22} />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-black font-raleway text-sm">{link.label}</p>
                        <p className="text-gray-400 text-xs font-quicksand mt-0.5">{link.description}</p>
                      </div>
                      <div className="text-gray-350 group-hover:text-[#0BBDC6] group-hover:translate-x-1.5 transition-all duration-300">
                        <ArrowRight size={20} />
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Availability */}
            <motion.div
              variants={fadeUp}
              className="bg-[#0BBDC6]/8 border border-[#0BBDC6]/20 rounded-full py-4 px-6 flex items-center gap-3 w-fit shadow-[0_4px_20px_rgba(11,189,198,0.1)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              </span>
              <p className="text-gray-800 font-semibold text-sm font-quicksand">
                Currently available for freelance projects!
              </p>
            </motion.div>
          </div>

          {/* Right: Contact form */}
          <motion.div
            variants={fadeRight}
            className="bg-white rounded-[24px] p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100/80"
          >
            <p className="text-xl font-black font-raleway text-black mb-8">Send a Message ✉️</p>

            <form
              id="contact-form"
              onSubmit={handleWhatsAppSubmit}
              className="flex flex-col gap-6"
              noValidate
            >

              {/* Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-xs font-bold text-gray-500 uppercase tracking-wider font-raleway">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={fields.name}
                  onChange={handleChange}
                  className={`w-full px-6 py-4 rounded-2xl border text-sm font-quicksand text-black placeholder-gray-450 outline-none transition-all duration-300 ${
                    errors.name
                      ? "border-red-200 bg-red-50/20 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                      : "border-gray-200 bg-gray-50/40 hover:bg-gray-50/70 hover:border-gray-350 focus:bg-white focus:border-[#0BBDC6] focus:ring-4 focus:ring-cyan-500/10"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs font-semibold mt-1 pl-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-xs font-bold text-gray-500 uppercase tracking-wider font-raleway">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="e.g. priya@company.com"
                  value={fields.email}
                  onChange={handleChange}
                  className={`w-full px-6 py-4 rounded-2xl border text-sm font-quicksand text-black placeholder-gray-450 outline-none transition-all duration-300 ${
                    errors.email
                      ? "border-red-200 bg-red-50/20 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                      : "border-gray-200 bg-gray-50/40 hover:bg-gray-50/70 hover:border-gray-350 focus:bg-white focus:border-[#0BBDC6] focus:ring-4 focus:ring-cyan-500/10"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs font-semibold mt-1 pl-1">{errors.email}</p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-xs font-bold text-gray-500 uppercase tracking-wider font-raleway">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, timeline, or just say hi! 👋"
                  value={fields.message}
                  onChange={handleChange}
                  className={`w-full px-6 py-4 rounded-2xl border text-sm font-quicksand text-black placeholder-gray-450 outline-none transition-all duration-300 resize-none ${
                    errors.message
                      ? "border-red-200 bg-red-50/20 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                      : "border-gray-200 bg-gray-50/40 hover:bg-gray-50/70 hover:border-gray-350 focus:bg-white focus:border-[#0BBDC6] focus:ring-4 focus:ring-cyan-500/10"
                  }`}
                />
                {errors.message && (
                  <p className="text-red-500 text-xs font-semibold mt-1 pl-1">{errors.message}</p>
                )}
              </div>

              {/* Status messages */}
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl p-4 text-sm font-semibold font-quicksand"
                  >
                    ✅ WhatsApp opened! Your message is ready to send.
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <RippleButton
                variant="coral"
                size="md"
                type="submit"
                disabled={status === "loading"}
                id="contact-submit-btn"
                className="w-full justify-center py-4 mt-2 rounded-full hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_25px_rgba(242,105,83,0.25)] hover:shadow-[0_12px_30px_rgba(242,105,83,0.4)]"
              >
                {status === "loading" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Opening WhatsApp...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </RippleButton>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
