import Hero from '@/src/components/Hero';
import Section from '@/src/components/Section';
import { ProjectCard, SkillCard, CertCard } from '@/src/components/Cards';
import { Shield, Globe, ArrowRight, CheckCircle2, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Quick About Section */}
      <Section 
        subtitle="Introduction" 
        title="Bridging Security and Strategy"
        className="bg-brand-grey/30"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-xl text-gray-600 leading-relaxed">
              I am a University student at National Open University, Nigeria, with a passion for 
              <span className="text-brand-dark font-bold"> Governance, Risk, and Compliance (GRC)</span>.
            </p>
            <p className="text-lg text-gray-500 leading-relaxed">
              With a background in both Digital Marketing and Cybersecurity, I bring a unique perspective 
              to the tech industry—combining the strategic mindset of a marketer with the vigilant 
              awareness of a security professional.
            </p>
            <ul className="space-y-4">
              {[
                '3MTT Fellow – Cybersecurity',
                'Cisco Certified CyberOps Associate',
                'Digital Marketing Strategist',
                'Future GRC Specialist'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-brand-dark font-semibold">
                  <CheckCircle2 className="text-brand-pink" size={20} />
                  {item}
                </li>
              ))}
            </ul>
            <Link 
              to="/about" 
              className="inline-flex items-center gap-2 text-brand-pink font-bold hover:gap-4 transition-all pt-4"
            >
              Read my full story <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
              <Shield className="text-brand-dark mb-4" size={32} />
              <h3 className="font-bold mb-2">Cybersecurity</h3>
              <p className="text-sm text-gray-500">Threat analysis, network defense, and ethical hacking.</p>
            </div>
            <div className="bg-brand-dark p-8 rounded-[2rem] shadow-xl text-white mt-12">
              <Globe className="text-brand-pink mb-4" size={32} />
              <h3 className="font-bold mb-2">Marketing</h3>
              <p className="text-sm text-gray-300">Strategic growth, data management, and digital presence.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Featured Skills */}
      <Section subtitle="Expertise" title="My Core Skills">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard name="CyberOps" icon={Shield} level={85} color="#1e3a8a" />
          <SkillCard name="Digital Marketing" icon={Globe} level={90} color="#ec4899" />
          <SkillCard name="Network Defense" icon={Shield} level={80} color="#60a5fa" />
        </div>
        <div className="text-center mt-12">
          <Link to="/skills" className="bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold inline-block hover:bg-brand-pink transition-all">
            View All Skills
          </Link>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section subtitle="Portfolio" title="Featured Projects" className="bg-brand-grey/30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ProjectCard 
            title="Password Strength Assessment Tool"
            description="Built a tool to evaluate password security based on complexity and provide real-time user feedback."
            tools={['Python', 'Security Logic', 'UI Design']}
            outcome="Improved user awareness of password vulnerabilities."
            category="Cybersecurity"
          />
          <ProjectCard 
            title="Packet Sniffer Development"
            description="Developed a tool to capture and analyze network traffic, displaying IP addresses, protocols, and payload data."
            tools={['Wireshark', 'Networking', 'Python']}
            outcome="Successfully mapped network traffic for vulnerability assessment."
            category="Cybersecurity"
          />
        </div>
        <div className="text-center mt-12">
          <Link to="/projects" className="bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold inline-block hover:bg-brand-pink transition-all">
            Explore All Projects
          </Link>
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-brand-dark text-white text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Ready to secure your digital future?</h2>
          <p className="text-xl text-gray-400 mb-12">
            I'm currently seeking internship opportunities in GRC and Cybersecurity. 
            Let's discuss how I can add value to your team.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/contact" className="bg-brand-pink text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-brand-dark transition-all shadow-xl shadow-brand-pink/20">
              Get In Touch
            </Link>
            <Link to="/resume" className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all">
              View Resume
            </Link>
          </div>
        </motion.div>
      </Section>
    </main>
  );
}
