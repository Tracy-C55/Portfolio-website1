import Section from '@/src/components/Section';
import { motion } from 'motion/react';
import { GraduationCap, Target, Heart, Briefcase } from 'lucide-react';

export default function About() {
  return (
    <main className="pt-20">
      <Section subtitle="My Story" title="About Tracy Nworie">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="prose prose-lg text-gray-600">
              <p>
                I am an enthusiastic and detail-oriented professional with over 3 years of secretarial and administrative experience. 
                Currently, I am a University student at the <strong>National Open University</strong>, where I am focusing on building 
                a career in <strong>Governance, Risk & Compliance (GRC)</strong> and cybersecurity.
              </p>
              <p>
                My journey into tech started with a fascination for how digital systems can be both powerful marketing tools 
                and vulnerable targets. This led me to pursue certifications in both Digital Marketing and Cybersecurity, 
                allowing me to bridge the gap between business growth and digital safety.
              </p>
              <p>
                I am recognized for a proactive work ethic, strong communication skills, and the ability to translate 
                complex technical security needs into actionable business operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div className="bg-brand-grey p-6 rounded-2xl border border-gray-100">
                <Target className="text-brand-pink mb-4" size={28} />
                <h3 className="font-bold mb-2">Career Goal</h3>
                <p className="text-sm text-gray-500">To become a leading GRC professional in cybersecurity within the next 2 years.</p>
              </div>
              <div className="bg-brand-grey p-6 rounded-2xl border border-gray-100">
                <Heart className="text-brand-blue mb-4" size={28} />
                <h3 className="font-bold mb-2">Interests</h3>
                <p className="text-sm text-gray-500">Technology exploration, cybersecurity labs, reading, and travel.</p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-yellow/20 rounded-full blur-2xl" />
              <h3 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                <GraduationCap className="text-brand-dark" /> Education
              </h3>
              <div className="space-y-8 relative z-10">
                <EducationItem 
                  title="B.Sc. (In Progress)"
                  institution="National Open University"
                  period="Present"
                />
                <EducationItem 
                  title="Graduate Diploma in Public Administration"
                  institution="ICSAN"
                  period="2007"
                />
                <EducationItem 
                  title="Senior Secondary Certificate (SSCE)"
                  institution="Agidingbi Grammar School"
                  period="2006"
                />
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                <Briefcase className="text-brand-dark" /> Experience
              </h3>
              <div className="space-y-8">
                <ExperienceItem 
                  role="Cybersecurity Intern"
                  company="Prodigy Info Tech"
                  period="Jul 2024 – Aug 2024"
                  description="Developed security tools and assisted in drafting security policies and procedures."
                />
                <ExperienceItem 
                  role="Secretary"
                  company="KTA Freight Services"
                  period="Jan 2022 – Oct 2025"
                  description="Managed executive calendars and client communications, improving document retrieval by 50%."
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}

function EducationItem({ title, institution, period }: { title: string, institution: string, period: string }) {
  return (
    <div className="border-l-2 border-brand-blue/30 pl-6 relative">
      <div className="absolute w-3 h-3 bg-brand-blue rounded-full -left-[7px] top-1.5" />
      <h4 className="font-bold text-brand-dark">{title}</h4>
      <p className="text-brand-pink text-sm font-semibold">{institution}</p>
      <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-1">{period}</p>
    </div>
  );
}

function ExperienceItem({ role, company, period, description }: { role: string, company: string, period: string, description: string }) {
  return (
    <div className="border-l-2 border-brand-pink/30 pl-6 relative">
      <div className="absolute w-3 h-3 bg-brand-pink rounded-full -left-[7px] top-1.5" />
      <h4 className="font-bold text-brand-dark">{role}</h4>
      <p className="text-brand-blue text-sm font-semibold">{company}</p>
      <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-1 mb-2">{period}</p>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}
