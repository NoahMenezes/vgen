import { motion } from 'framer-motion';
import ContactForm from './ContactForm';
import Team from './Team';

const ContactMobile = () => {
  return (
    <div className="w-full h-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full space-y-8"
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
  );
};

export default ContactMobile;