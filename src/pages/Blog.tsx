import Section from '@/src/components/Section';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    title: "The Importance of GRC in Modern Cybersecurity",
    excerpt: "Understanding how Governance, Risk, and Compliance frameworks help organizations stay secure and compliant in a digital-first world.",
    date: "April 10, 2026",
    author: "Tracy Nworie",
    category: "Cybersecurity",
    image: "https://picsum.photos/seed/grc/800/500"
  },
  {
    title: "Bridging the Gap: Marketing Strategy and Data Security",
    excerpt: "How digital marketers can implement robust data security measures to build customer trust and protect brand reputation.",
    date: "March 25, 2026",
    author: "Tracy Nworie",
    category: "Digital Marketing",
    image: "https://picsum.photos/seed/marketing-security/800/500"
  },
  {
    title: "My Journey as a 3MTT Cybersecurity Fellow",
    excerpt: "Reflecting on my experience and learnings during the 3MTT fellowship program and how it shaped my career goals.",
    date: "February 15, 2026",
    author: "Tracy Nworie",
    category: "Personal Journey",
    image: "https://picsum.photos/seed/3mtt/800/500"
  }
];

export default function Blog() {
  return (
    <main className="pt-20">
      <Section subtitle="Insights" title="Blog & Articles">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col group"
            >
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-dark">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                </div>
                <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-brand-pink transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-6 border-t border-gray-50 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-brand-grey flex items-center justify-center text-brand-dark overflow-hidden">
                      <img 
                        src="/tracy.jpg" 
                        alt="Tracy" 
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://picsum.photos/seed/tracy-avatar/100/100";
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold text-brand-dark">{post.author}</span>
                  </div>
                  <Link to={`/blog/${i}`} className="text-brand-pink hover:translate-x-1 transition-transform">
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-500 mb-8">Stay tuned for more articles on GRC, Cybersecurity, and Digital Marketing.</p>
          <button className="bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-pink transition-all">
            Subscribe to Newsletter
          </button>
        </div>
      </Section>
    </main>
  );
}
