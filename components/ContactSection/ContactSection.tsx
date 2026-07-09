"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Circle } from "lucide-react";

const WHATSAPP_NUMBER = "918421012788";

interface InputGroupProps {
  label: string;
  placeholder: string;
  type: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

function InputGroup({
  label,
  placeholder,
  type,
  name,
  value,
  onChange,
  required = false,
}: InputGroupProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label htmlFor={name} className="text-sm font-medium text-white/80">
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full bg-brand-gray border-none rounded-xl h-12 px-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all duration-200 text-sm"
      />
    </div>
  );
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, phone } = formData;
    if (!name || !email || !phone) {
      alert("Please fill in all the fields.");
      return;
    }

    const message = [
      "Hi there! I'm interested in your services.",
      "",
      `• Name: ${name}`,
      `• Email: ${email}`,
      `• Phone: ${phone}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      className="relative flex min-h-[100dvh] w-full bg-black selection:bg-white/30 p-2 lg:h-[100dvh] lg:overflow-hidden lg:p-4 z-20"
      aria-labelledby="contact-heading"
    >
      <div className="flex w-full h-full gap-4 relative">
        {/* Left: brand panel (static poster — no heavy autoplay video) */}
        <div className="relative w-[52%] hidden lg:flex flex-col items-start justify-end pb-32 px-16 rounded-3xl overflow-hidden shadow-2xl h-full bg-gradient-to-br from-zinc-900 via-black to-zinc-950">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.12), transparent 45%), radial-gradient(circle at 80% 80%, rgba(6,182,212,0.15), transparent 40%)",
            }}
            aria-hidden
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15, delayChildren: 0.2 },
              },
            }}
            className="z-10 w-full max-w-md space-y-12"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5 },
                },
              }}
              className="flex items-center gap-2"
            >
              <Circle className="w-5 h-5 text-white fill-white" />
              <span className="text-xl font-semibold tracking-tight text-white font-sans">
                Vgen Agency
              </span>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5 },
                },
              }}
              className="space-y-4 border-l border-white/20 pl-6"
            >
              <p className="text-2xl font-light italic leading-relaxed text-white/90 font-serif-headline">
                &ldquo;We don&apos;t just build websites. We craft digital
                experiences that redefine how brands connect with their
                audiences.&rdquo;
              </p>
              <span className="block text-xs font-semibold tracking-widest uppercase text-white/40 font-sans">
                — Vgen Team
              </span>
            </motion.div>
          </motion.div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-start lg:justify-between pt-28 pb-8 lg:py-8 px-6 sm:px-12 lg:px-16 xl:px-24 overflow-y-auto lg:overflow-hidden h-full">
          <div className="hidden lg:block" />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-xl space-y-6 lg:space-y-8"
          >
            <div>
              <h2
                id="contact-heading"
                className="text-3xl font-medium tracking-tight text-white font-sans"
              >
                Contact Us
              </h2>
              <p className="text-white/40 text-sm mt-2 font-sans">
                Share your details and we&apos;ll open WhatsApp with a ready
                message. Prefer email?{" "}
                <a
                  href="mailto:support@vgen.studio"
                  className="text-white/70 underline-offset-2 hover:underline"
                >
                  support@vgen.studio
                </a>
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <InputGroup
                label="Full Name"
                placeholder="Enter your name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <InputGroup
                label="Email Address"
                placeholder="you@domain.com"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <InputGroup
                label="Phone Number"
                placeholder="+91 XXXXX XXXXX"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
              <button
                type="submit"
                className="w-full h-14 bg-white text-black font-semibold rounded-xl hover:bg-white/90 active:scale-[0.98] transition-all duration-200 mt-6 cursor-pointer font-sans"
              >
                Continue on WhatsApp
              </button>
            </form>
          </motion.div>

          <div className="w-full max-w-xl pt-8 mt-auto lg:mt-12 border-t border-white/10 flex flex-col gap-3">
            <span className="text-[10px] uppercase tracking-widest text-white/30 font-medium font-sans">
              Our Team
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white/50 font-medium font-sans">
              <span>Noah Menezes</span>
              <span className="text-white/20">•</span>
              <span>Jared Furtado</span>
              <span className="text-white/20">•</span>
              <span>Piyush Prajapat</span>
              <span className="text-white/20">•</span>
              <span>Vibhu Porobo</span>
              <span className="text-white/20">•</span>
              <span>G. Kaarthikeya</span>
            </div>
            <a
              href="https://youtube.com/@vgenstudio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/40 hover:text-white/80 transition-colors font-sans mt-1 w-fit"
            >
              YouTube @vgenstudio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
