import Section from '@/src/components/Section';
import { FileText, Download, ExternalLink, Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import React from 'react';
import { motion } from 'motion/react';

export default function Resume() {
  return (
    <main className="pt-20">
      <Section subtitle="Curriculum Vitae" title="My Resume">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Sidebar / Quick Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
              <div className="w-24 h-24 bg-brand-dark rounded-3xl mb-6 overflow-hidden">
                <img 
                  src="/tracy.jpg" 
                  alt="Tracy Nworie" 
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://picsum.photos/seed/tracy-profile/200/200";
                  }}
                />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">Tracy Nworie</h3>
              <p className="text-brand-pink font-bold text-sm uppercase tracking-widest mb-6">Future GRC Specialist</p>
              
              <div className="space-y-4 pt-6 border-t border-gray-50">
                <ContactItem icon={Mail} text="tracytina27@gmail.com" />
                <ContactItem icon={Phone} text="+234-7033895776" />
                <ContactItem icon={MapPin} text="Ikeja, Lagos, Nigeria" />
              </div>

              <div className="flex gap-4 mt-8">
                <a href="https://www.linkedin.com/in/tracy-nworie-8abb806a/" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-grey rounded-xl text-brand-dark hover:bg-brand-pink hover:text-white transition-all">
                  <Linkedin size={20} />
                </a>
                <a href="https://github.com/Tracy-C55/Portfolio" target="_blank" rel="noopener noreferrer" className="p-3 bg-brand-grey rounded-xl text-brand-dark hover:bg-brand-pink hover:text-white transition-all">
                  <Github size={20} />
                </a>
              </div>
            </div>

            <div className="bg-brand-dark text-white p-8 rounded-[2rem] shadow-xl">
              <h4 className="font-bold mb-6 flex items-center gap-2">
                <FileText size={20} className="text-brand-pink" /> Resume Actions
              </h4>
              <div className="space-y-4">
                <button className="w-full bg-brand-pink text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-brand-dark transition-all">
                  <Download size={20} /> Download PDF
                </button>
                <button className="w-full bg-white/10 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                  <ExternalLink size={20} /> View Fullscreen
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-6 text-center">Last updated: April 2026</p>
            </div>
          </div>

          {/* Resume Content Preview */}
          <div className="lg:col-span-2 space-y-12">
            <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-sm border border-gray-100 min-h-[800px]">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h2 className="text-4xl font-display font-bold mb-2">Tracy Celestina Nworie</h2>
                  <p className="text-gray-500 font-medium">Cybersecurity Enthusiast & Digital Marketing Strategist</p>
                </div>
              </div>

              <div className="space-y-10">
                <ResumeSection title="Summary">
                  <p className="text-gray-600 leading-relaxed">
                    Enthusiastic and detail-oriented with 3+ years of secretarial/administrative experience and growing expertise in cybersecurity through internships and certifications. Skilled in organizational support, customer service, and process optimization, with hands-on exposure to network security, threat analysis, and policy documentation. Currently pursuing further studies to build a career in Governance, Risk & Compliance (GRC) and cybersecurity.
                  </p>
                </ResumeSection>

                <ResumeSection title="Experience">
                  <div className="space-y-8">
                    <ResumeItem 
                      title="Cybersecurity Intern"
                      org="Prodigy Info Tech"
                      period="Jul 2024 – Aug 2024"
                      points={[
                        "Built a password strength assessment tool to evaluate security based on complexity.",
                        "Developed a packet sniffer tool to capture and analyze network traffic.",
                        "Assisted in drafting and maintaining security policies and procedures."
                      ]}
                    />
                    <ResumeItem 
                      title="Secretary"
                      org="KTA Freight Services"
                      period="Jan 2022 – Oct 2025"
                      points={[
                        "Managed executive calendars, correspondence, and client communications.",
                        "Created and maintained filing systems, reducing document retrieval time by 50%.",
                        "Coordinated meetings and prepared reports for senior management."
                      ]}
                    />
                  </div>
                </ResumeSection>

                <ResumeSection title="Education">
                  <div className="space-y-6">
                    <ResumeItem 
                      title="B.Sc. (In Progress)"
                      org="National Open University"
                      period="Present"
                    />
                    <ResumeItem 
                      title="Graduate Diploma in Public Administration"
                      org="ICSAN"
                      period="2007"
                    />
                  </div>
                </ResumeSection>
              </div>
            </div>
          </div>

        </div>
      </Section>
    </main>
  );
}

function ContactItem({ icon: Icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center gap-3 text-gray-600">
      <div className="w-8 h-8 rounded-lg bg-brand-grey flex items-center justify-center text-brand-dark">
        <Icon size={16} />
      </div>
      <span className="text-sm font-medium">{text}</span>
    </div>
  );
}

function ResumeSection({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-brand-dark mb-6 border-b border-gray-100 pb-2 uppercase tracking-widest text-xs">{title}</h3>
      {children}
    </div>
  );
}

function ResumeItem({ title, org, period, points }: { title: string, org: string, period: string, points?: string[] }) {
  return (
    <div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-3">
        <h4 className="font-bold text-brand-dark text-lg">{title}</h4>
        <span className="text-xs font-bold text-brand-pink bg-brand-pink/5 px-2 py-1 rounded-md">{period}</span>
      </div>
      <p className="text-brand-blue font-semibold text-sm mb-3">{org}</p>
      {points && (
        <ul className="list-disc list-outside ml-4 space-y-2 text-gray-600 text-sm">
          {points.map((point, i) => <li key={i}>{point}</li>)}
        </ul>
      )}
    </div>
  );
}
