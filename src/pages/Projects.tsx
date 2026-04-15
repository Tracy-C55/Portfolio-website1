import Section from '@/src/components/Section';
import { ProjectCard } from '@/src/components/Cards';
import { motion } from 'motion/react';

export default function Projects() {
  return (
    <main className="pt-20">
      <Section subtitle="My Work" title="Projects Portfolio">
        
        <div className="mb-20">
          <h3 className="text-3xl font-display font-bold mb-10 border-b-4 border-brand-dark inline-block pb-2">
            Cybersecurity Projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ProjectCard 
              title="Password Strength Assessment Tool"
              description="A comprehensive tool designed to evaluate the security of passwords based on complexity, length, and common patterns. It provides actionable feedback to users to improve their security posture."
              tools={['Python', 'Regex', 'Security Logic']}
              outcome="Successfully identified weak passwords and educated users on creating robust credentials."
              category="Cybersecurity"
            />
            <ProjectCard 
              title="Packet Sniffer Tool"
              description="Developed a network monitoring tool that captures and analyzes live traffic. It displays critical data such as source/destination IP addresses, protocols used, and payload information."
              tools={['Wireshark', 'Python', 'Networking Fundamentals']}
              outcome="Enhanced visibility into network traffic and helped identify potential unauthorized communications."
              category="Cybersecurity"
            />
            <ProjectCard 
              title="Security Policy Drafting"
              description="Assisted in the creation and maintenance of organizational security policies and procedures to ensure compliance with industry standards."
              tools={['GRC Frameworks', 'Documentation', 'Compliance Standards']}
              outcome="Improved organizational compliance documentation and streamlined security audits."
              category="Cybersecurity"
            />
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-display font-bold mb-10 border-b-4 border-brand-pink inline-block pb-2">
            Digital Marketing Projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ProjectCard 
              title="Strategic Brand Growth Campaign"
              description="Developed a multi-channel digital marketing strategy for a local business, focusing on brand awareness and customer acquisition through social media and SEO."
              tools={['Social Media Analytics', 'SEO Tools', 'Content Strategy']}
              outcome="Achieved a 40% increase in online engagement and a 25% growth in lead generation."
              category="Digital Marketing"
            />
            <ProjectCard 
              title="Responsible Data Management Initiative"
              description="Implemented a data management framework for a marketing project, ensuring all customer data was handled responsibly and in compliance with privacy regulations."
              tools={['Data.org Framework', 'Privacy Policy', 'Data Governance']}
              outcome="Ensured 100% compliance with data privacy standards and built customer trust."
              category="Digital Marketing"
            />
          </div>
        </div>

      </Section>
    </main>
  );
}
