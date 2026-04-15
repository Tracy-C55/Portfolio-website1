import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface SkillCardProps {
  name: string;
  icon: LucideIcon;
  level: number; // 0-100
  color: string;
}

export function SkillCard({ name, icon: Icon, level, color }: SkillCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-brand-grey p-6 rounded-2xl border border-gray-100 group"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white`} style={{ backgroundColor: color }}>
          <Icon size={24} />
        </div>
        <h3 className="font-bold text-lg">{name}</h3>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </motion.div>
  );
}

interface ProjectCardProps {
  title: string;
  description: string;
  tools: string[];
  outcome: string;
  category: 'Cybersecurity' | 'Digital Marketing';
  image?: string;
}

export function ProjectCard({ title, description, tools, outcome, category, image }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 flex flex-col h-full"
    >
      <div className="h-56 relative overflow-hidden">
        <img 
          src={image || `https://picsum.photos/seed/${title}/800/600`} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-white ${category === 'Cybersecurity' ? 'bg-brand-dark' : 'bg-brand-pink'}`}>
            {category}
          </span>
        </div>
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-display font-bold mb-4">{title}</h3>
        <p className="text-gray-600 mb-6 line-clamp-3">{description}</p>
        
        <div className="mb-6">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Tools Used</p>
          <div className="flex flex-wrap gap-2">
            {tools.map(tool => (
              <span key={tool} className="px-3 py-1 bg-brand-grey rounded-lg text-xs font-medium text-brand-dark">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-gray-50">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Outcome</p>
          <p className="text-sm font-semibold text-brand-dark">{outcome}</p>
        </div>
      </div>
    </motion.div>
  );
}

interface CertCardProps {
  title: string;
  issuer: string;
  year: string;
  icon?: LucideIcon;
}

export const CertCard: React.FC<CertCardProps> = ({ title, issuer, year, icon: Icon }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-5"
    >
      <div className="w-14 h-14 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue flex-shrink-0">
        {Icon ? <Icon size={28} /> : <span className="font-bold text-xl">{issuer[0]}</span>}
      </div>
      <div>
        <h3 className="font-bold text-brand-dark mb-1 leading-tight">{title}</h3>
        <p className="text-sm text-gray-500 mb-2">{issuer}</p>
        <span className="text-xs font-bold text-brand-pink bg-brand-pink/5 px-2 py-1 rounded-md">{year}</span>
      </div>
    </motion.div>
  );
}
