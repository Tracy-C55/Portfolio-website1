import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  id?: string;
  dark?: boolean;
}

export default function Section({ children, title, subtitle, className, id, dark }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn(
        'py-24 px-6', 
        dark ? 'bg-brand-dark text-white' : 'bg-white text-brand-dark',
        className
      )}
    >
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className="mb-16 text-center max-w-3xl mx-auto">
            {subtitle && (
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-brand-pink font-bold uppercase tracking-[0.2em] text-xs mb-4 block"
              >
                {subtitle}
              </motion.span>
            )}
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-display font-bold"
              >
                {title}
              </motion.h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
