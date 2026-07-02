"use client"
import { useState } from 'react';
import React from 'react'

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
  required = false
}: InputGroupProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-sm font-medium text-white/80">{label}</label>
      <input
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

const ContactForm = () => {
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
    
        const baseMessage = `Hi Vgen Team! I would like to get in touch to discuss a new project.\n\n• Name: ${name}\n• Email: ${email}\n• Phone: ${phone}`;
        const encodedMessage = encodeURIComponent(baseMessage);
        const whatsappUrl = `https://wa.me/918329210187?text=${encodedMessage}`;
        window.open(whatsappUrl, "_blank");
      };
  return (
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
              
              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] border border-[#333] text-white py-3 px-6 rounded-xl font-medium transition-all duration-200 text-sm hover:border-white/30 hover:from-white/10 hover:to-white/10 flex items-center justify-center gap-2"
              >
                <span>Chat on WhatsApp</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M1.73 22.52L0 16.94c-.17-.68.11-1.4.59-1.88 1.51-1.51 3.85-1.51 5.36 0l.83.84.77-.77c1.48-1.48 3.82-1.48 5.29 0 1.51 1.51 1.51 3.95 0 5.46l-1.08 1.08c-.19.19-.45.28-.71.28-.27 0-.54-.1-.73-.28L12.02 19.02c-.68-.68-1.81-.68-2.49 0l-1.1 1.1c-.37.37-.87.56-1.37.56-.5 0-1-.19-1.37-.56zm10.15-16.14c-1.08-1.08-2.84-1.08-3.93 0l-.55.56c-.11.1-.11.29 0 .39.11.1.29.1.39 0l.55-.55c.76-.76 2.01-.76 2.77 0l.56.55c.1.1.29.1.39 0l.55-.55c.74-.74 1.97-.74 2.71 0l.56.56c.1.1.29.1.39 0l.55-.55c.76-.76 2.01-.76 2.77 0l.55.56c.1.1.29.1.39 0l.55-.55c.74-.74 1.97-.74 2.71 0l1.14 1.14c.74.74.74 1.95 0 2.7l-3.62 3.63c-.55.55-1.44.55-2 0l-1.1-1.1c-.69-.68-1.81-.68-2.49 0l-1.1 1.1c-.55.54-1.44.54-1.98 0L2.94 17.02c-.55-.55-.55-1.45 0-2l3.63-3.63c.55-.55 1.45-.55 2 0l1.1 1.1c.69.68 1.81.68 2.49 0l1.1-1.1c.55-.55 1.45-.55 2 0l3.62 3.62c.75.75 1.96.75 2.71 0l1.15-1.15c.74-.74.74-1.95 0-2.7L11.88 5.39zm10.06 10.06L12 21.11l4.65-4.65c.55-.55.55-1.45 0-2l-2.33-2.33c-.55-.55-1.44-.55-1.99 0L12 16.2l-1.12-1.12c-.55-.55-1.45-.55-2 0l-2.33 2.33c-.55.55-.55 1.45 0 2l4.65 4.65z"/>
                </svg>
              </button>
            </form>
  )
}

export default ContactForm