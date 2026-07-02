import React from 'react';
import { motion } from 'framer-motion';
import ContactHero from './ContactHero';
import Team from './Team';
import ContactForm from './ContactForm';

const ContactDesktop = () => {
  return (
    <div className="flex w-full h-[90vh] gap-4 relative">
      {/* Left Column: Hero Video & Agency Quote */}
      <ContactHero />

      {/* Right Column: Contact Form & Team */}
      <div className="flex-1 flex flex-col justify-center py-12 px-12 overflow-y-auto h-full scrollbar-hide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-xl space-y-8"
        >
          <div>
            <h2 className="text-3xl font-medium tracking-tight text-white font-sans">Contact Us</h2>
            <p className="text-white/40 text-sm mt-2 font-sans">
              Input your details below to instantly start a conversation on WhatsApp.
            </p>
          </div>

          <ContactForm />
          
          <div className="pt-8 border-t border-white/10">
            <Team />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactDesktop;