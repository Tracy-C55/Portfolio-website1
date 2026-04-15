import Section from '@/src/components/Section';
import { SkillCard } from '@/src/components/Cards';
import { Shield, Globe, Cpu, Layout, Search, Database, Lock, Network, Code } from 'lucide-react';

export default function Skills() {
  return (
    <main className="pt-20">
      <Section subtitle="Expertise" title="My Professional Skills">
        
        <div className="mb-20">
          <h3 className="text-2xl font-display font-bold mb-10 flex items-center gap-3">
            <Shield className="text-brand-dark" /> Cybersecurity
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkillCard name="CyberOps" icon={Shield} level={85} color="#1e3a8a" />
            <SkillCard name="Network Defense" icon={Network} level={80} color="#1e3a8a" />
            <SkillCard name="Ethical Hacking" icon={Lock} level={75} color="#1e3a8a" />
            <SkillCard name="Threat Management" icon={Shield} level={82} color="#1e3a8a" />
            <SkillCard name="Security Policies" icon={Database} level={90} color="#1e3a8a" />
            <SkillCard name="Wireshark" icon={Search} level={88} color="#1e3a8a" />
          </div>
        </div>

        <div className="mb-20">
          <h3 className="text-2xl font-display font-bold mb-10 flex items-center gap-3">
            <Globe className="text-brand-pink" /> Digital Marketing
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkillCard name="Strategy" icon={Target} level={92} color="#ec4899" />
            <SkillCard name="Content Marketing" icon={Layout} level={85} color="#ec4899" />
            <SkillCard name="SEO" icon={Search} level={80} color="#ec4899" />
            <SkillCard name="Data Management" icon={Database} level={88} color="#ec4899" />
            <SkillCard name="Social Media" icon={Globe} level={90} color="#ec4899" />
            <SkillCard name="Analytics" icon={Cpu} level={82} color="#ec4899" />
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-display font-bold mb-10 flex items-center gap-3">
            <Cpu className="text-brand-blue" /> Tools & Technologies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkillCard name="MS Office Suite" icon={Layout} level={95} color="#60a5fa" />
            <SkillCard name="Packet Sniffer" icon={Search} level={85} color="#60a5fa" />
            <SkillCard name="Cisco Tools" icon={Cpu} level={80} color="#60a5fa" />
            <SkillCard name="React / JS" icon={Code} level={70} color="#60a5fa" />
            <SkillCard name="Gen AI Tools" icon={Cpu} level={85} color="#60a5fa" />
            <SkillCard name="Linux Basics" icon={Cpu} level={75} color="#60a5fa" />
          </div>
        </div>

      </Section>
    </main>
  );
}

import { Target } from 'lucide-react';
