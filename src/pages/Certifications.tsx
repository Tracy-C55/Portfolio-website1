import Section from '@/src/components/Section';
import { CertCard } from '@/src/components/Cards';
import { Shield, Award, Cpu, Globe, Lock, Database } from 'lucide-react';
import React from 'react';

const certifications = [
  { title: '3MTT Fellow – Cybersecurity', issuer: '3MTT Nigeria', year: '2025', icon: Award },
  { title: 'Cisco - CyberOps Associate', issuer: 'Cisco', year: '2024', icon: Shield },
  { title: 'Cisco – Intro to Cybersecurity', issuer: 'Cisco', year: '2024', icon: Shield },
  { title: 'Cisco – Cyber Threat Management', issuer: 'Cisco', year: '2024', icon: Shield },
  { title: 'Cisco – Network Defense', issuer: 'Cisco', year: '2024', icon: Shield },
  { title: 'Cisco – Ethical Hacker', issuer: 'Cisco', year: '2024', icon: Lock },
  { title: 'Cisco – English for IT 1 & 2', issuer: 'Cisco', year: '2024', icon: Cpu },
  { title: 'INGRYD Academy – Cybersecurity', issuer: 'INGRYD Academy', year: '2024', icon: Award },
  { title: 'Career Essentials in Gen AI', issuer: 'Microsoft & LinkedIn', year: '2024', icon: Cpu },
  { title: 'Responsible Data Management', issuer: 'Data.org', year: '2024', icon: Database },
];

export default function Certifications() {
  return (
    <main className="pt-20">
      <Section subtitle="Achievements" title="Certifications & Training">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <CertCard 
              key={i}
              title={cert.title}
              issuer={cert.issuer}
              year={cert.year}
              icon={cert.icon}
            />
          ))}
        </div>

        <div className="mt-20 bg-brand-dark rounded-[3rem] p-12 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-pink/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-display font-bold mb-6">Continuous Learning</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                I believe that in the rapidly evolving fields of Cybersecurity and Digital Marketing, 
                staying updated is not just an option—it's a necessity. I am constantly pursuing 
                new certifications and hands-on training to sharpen my skills and stay ahead of emerging threats.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-end">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center w-40">
                <span className="block text-3xl font-bold text-brand-pink mb-1">10+</span>
                <span className="text-xs font-bold uppercase tracking-widest opacity-60">Certs</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center w-40">
                <span className="block text-3xl font-bold text-brand-blue mb-1">5+</span>
                <span className="text-xs font-bold uppercase tracking-widest opacity-60">Issuers</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center w-40">
                <span className="block text-3xl font-bold text-brand-yellow mb-1">2025</span>
                <span className="text-xs font-bold uppercase tracking-widest opacity-60">Current</span>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
