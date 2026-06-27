"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, MessageCircle, Mail } from "lucide-react";
import { contactSchema, ContactFormValues } from "@/lib/validations";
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

const socialLinks = [
  {
    id: "contact-whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/91XXXXXXXXXX",
    icon: MessageCircle,
    color: "#25D366",
    bg: "#25D36618",
    description: "Chat directly",
  },
  {
    id: "contact-email",
    label: "Email",
    href: "mailto:drushtimorye@gmail.com",
    icon: Mail,
    color: "#F26953",
    bg: "#F2695318",
    description: "drushtimorye@gmail.com",
  },
  {
    id: "contact-behance",
    label: "Behance",
    href: "https://behance.net/drushtimorye",
    icon: null,
    text: "Be",
    color: "#1769ff",
    bg: "#1769ff18",
    description: "View portfolio",
  },
  {
    id: "contact-instagram",
    label: "Instagram",
    href: "https://instagram.com/drushtimorye",
    icon: InstagramIcon,
    color: "#E1306C",
    bg: "#E1306C18",
    description: "@drushtimorye",
  },
  {
    id: "contact-linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/drushtimorye",
    icon: LinkedinIcon,
    color: "#0077B5",
    bg: "#0077B518",
    description: "Connect professionally",
  },
];

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setStatus("success");
        reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMessage(result.message || "Something went wrong. Please try again.");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="relative section-pad px-6 md:px-12 bg-gray-50/50 overflow-hidden"
    >
      <BlobBackground variant="section" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="text-coral-500 font-bold text-sm uppercase tracking-[4px] mb-4"
          >
            Say Hello!
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl font-black font-raleway text-black"
          >
            Let&apos;s{" "}
            <span className="gradient-text-coral">Connect</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-gray-500 text-lg mt-4 max-w-xl mx-auto font-quicksand"
          >
            Got a project in mind? Want to collaborate? Or just want to say hi? I&apos;d love to hear from you.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Social links */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <motion.p
              variants={fadeUp}
              className="text-2xl font-black font-raleway text-black"
            >
              Find Me Here 👋
            </motion.p>

            <div className="flex flex-col gap-3">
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
                    className="flex items-center gap-4 bg-white rounded-2xl p-5 border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 group"
                    whileHover={{ x: 6, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-base font-black flex-shrink-0 transition-all duration-300"
                      style={{ color: link.color, background: link.bg }}
                    >
                      {Icon ? <Icon size={22} /> : <span>{link.text}</span>}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-black font-raleway text-sm">{link.label}</p>
                      <p className="text-gray-400 text-xs font-quicksand">{link.description}</p>
                    </div>
                    <span className="text-gray-300 group-hover:text-gray-500 transition-colors">→</span>
                  </motion.a>
                );
              })}
            </div>

            {/* Availability */}
            <motion.div
              variants={fadeUp}
              className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-5 flex items-center gap-3"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
              <p className="text-emerald-700 font-semibold text-sm font-quicksand">
                Currently available for freelance projects!
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100"
          >
            <p className="text-xl font-black font-raleway text-black mb-8">Send a Message ✉️</p>

            <form
              id="contact-form"
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
              noValidate
            >
              {/* Honeypot - hidden from users */}
              <input
                type="text"
                {...register("honeypot")}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-sm font-bold text-gray-700 font-raleway">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  {...register("name")}
                  className={`w-full px-5 py-3.5 rounded-xl border text-sm font-quicksand text-black placeholder-gray-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-coral-400/30 focus:border-coral-400 ${
                    errors.name ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs font-semibold">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-sm font-bold text-gray-700 font-raleway">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="e.g. priya@company.com"
                  {...register("email")}
                  className={`w-full px-5 py-3.5 rounded-xl border text-sm font-quicksand text-black placeholder-gray-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-coral-400/30 focus:border-coral-400 ${
                    errors.email ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs font-semibold">{errors.email.message}</p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="text-sm font-bold text-gray-700 font-raleway">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project, timeline, or just say hi! 👋"
                  {...register("message")}
                  className={`w-full px-5 py-3.5 rounded-xl border text-sm font-quicksand text-black placeholder-gray-300 outline-none transition-all duration-200 focus:ring-2 focus:ring-coral-400/30 focus:border-coral-400 resize-none ${
                    errors.message ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
                />
                {errors.message && (
                  <p className="text-red-500 text-xs font-semibold">{errors.message.message}</p>
                )}
              </div>

              {/* Status messages */}
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-4 text-sm font-semibold font-quicksand"
                  >
                    ✅ Message sent! I&apos;ll get back to you soon.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm font-semibold font-quicksand"
                  >
                    ❌ {errorMessage}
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
                className="w-full justify-center mt-1"
              >
                {status === "loading" ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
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
      </div>
    </section>
  );
}
