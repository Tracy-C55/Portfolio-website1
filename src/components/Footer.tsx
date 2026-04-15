import { Link } from 'react-router-dom';
import { Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-brand-pink rounded-lg flex items-center justify-center text-white">
              <span className="font-bold">T</span>
            </div>
            <span className="font-display font-bold text-2xl">Tracy Nworie</span>
          </Link>
          <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
            University student at National Open University, Nigeria. 
            Aspiring Governance, Risk, and Compliance (GRC) professional in cybersecurity. 
            Combining strategic digital marketing with robust security awareness.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.linkedin.com/in/tracy-nworie-8abb806a/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-pink transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="https://github.com/Tracy-C55/Portfolio" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-pink transition-colors"
            >
              <Github size={20} />
            </a>
            <a 
              href="mailto:tracytina27@gmail.com" 
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-pink transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/about" className="hover:text-white transition-colors">About Me</Link></li>
            <li><Link to="/skills" className="hover:text-white transition-colors">Skills</Link></li>
            <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
            <li><Link to="/certifications" className="hover:text-white transition-colors">Certifications</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-lg mb-6">Contact Info</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-brand-pink" />
              <span>Ikeja, Lagos, Nigeria</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-pink" />
              <span>+234-7033895776</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-pink" />
              <span>tracytina27@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Tracy Nworie. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
