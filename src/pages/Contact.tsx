import Section from '@/src/components/Section';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, you'd send the form data here
  };

  return (
    <main className="pt-20">
      <Section subtitle="Get In Touch" title="Let's Connect">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-display font-bold mb-6">Have a project in mind?</h3>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
                Whether you're looking for a GRC intern or a digital marketing strategist, I'd love to hear from you.
              </p>
              
              <div className="space-y-6">
                <ContactDetail 
                  icon={Mail} 
                  title="Email" 
                  value="tracytina27@gmail.com" 
                  link="mailto:tracytina27@gmail.com"
                />
                <ContactDetail 
                  icon={Phone} 
                  title="Phone" 
                  value="+234-7033895776" 
                  link="tel:+2347033895776"
                />
                <ContactDetail 
                  icon={MapPin} 
                  title="Location" 
                  value="Ikeja, Lagos, Nigeria" 
                />
              </div>
            </div>

            <div>
              <h4 className="font-bold text-brand-dark mb-6 uppercase tracking-widest text-xs">Follow Me</h4>
              <div className="flex gap-4">
                <SocialLink 
                  icon={Linkedin} 
                  href="https://www.linkedin.com/in/tracy-nworie-8abb806a/" 
                  label="LinkedIn"
                />
                <SocialLink 
                  icon={Github} 
                  href="https://github.com/Tracy-C55/Portfolio" 
                  label="GitHub"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-gray-50 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6 relative z-10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-brand-dark ml-1">Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-brand-grey border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-pink outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-brand-dark ml-1">Email</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full bg-brand-grey border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-pink outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-dark ml-1">Subject</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Project Inquiry"
                      className="w-full bg-brand-grey border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-pink outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-dark ml-1">Message</label>
                    <textarea 
                      required
                      rows={5}
                      placeholder="How can I help you?"
                      className="w-full bg-brand-grey border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-pink outline-none transition-all resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-brand-dark text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-brand-pink transition-all shadow-xl shadow-brand-dark/10"
                  >
                    Send Message <Send size={20} />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4">Message Sent!</h3>
                  <p className="text-gray-500 mb-8">
                    Thank you for reaching out, Tracy. I'll get back to you as soon as possible.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-brand-pink font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Background Decoration */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-pink/5 rounded-full blur-3xl" />
          </div>

        </div>
      </Section>
    </main>
  );
}

function ContactDetail({ icon: Icon, title, value, link }: { icon: any, title: string, value: string, link?: string }) {
  const content = (
    <div className="flex items-start gap-5 group">
      <div className="w-14 h-14 bg-brand-grey rounded-2xl flex items-center justify-center text-brand-dark group-hover:bg-brand-pink group-hover:text-white transition-all">
        <Icon size={24} />
      </div>
      <div>
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</h4>
        <p className="text-lg font-bold text-brand-dark">{value}</p>
      </div>
    </div>
  );

  return link ? <a href={link} className="block">{content}</a> : content;
}

function SocialLink({ icon: Icon, href, label }: { icon: any, href: string, label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-6 py-3 bg-brand-grey rounded-2xl text-brand-dark font-bold hover:bg-brand-dark hover:text-white transition-all"
    >
      <Icon size={20} />
      <span>{label}</span>
    </a>
  );
}
