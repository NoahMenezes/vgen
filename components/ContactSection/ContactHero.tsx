import React from 'react';
import { motion } from "framer-motion";
import { Circle } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const ContactHero = () => {
  return (
    <div className="relative w-[52%] hidden md:flex flex-col items-start justify-end pb-32 px-16 rounded-3xl overflow-hidden shadow-2xl h-full">
      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_081238_406ed0e3-5d83-436e-a512-0bbff7ec5b95.mp4" 
          type="video/mp4" 
        />
      </video>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="z-10 w-full max-w-md space-y-12"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-2">
          <Circle className="w-5 h-5 text-white fill-white" />
          <span className="text-xl font-semibold tracking-tight text-white font-sans">Vgen Studio</span>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-4 border-l border-white/20 pl-6">
          <p className="text-2xl font-light italic leading-relaxed text-white/90 font-serif-headline">
            "We don't just build websites. We craft digital experiences that redefine how brands connect with their audiences."
          </p>
          <span className="block text-xs font-semibold tracking-widest uppercase text-white/40 font-sans">
            — Vgen Team
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContactHero