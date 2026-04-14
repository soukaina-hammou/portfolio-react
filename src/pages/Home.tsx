import { motion } from 'motion/react';
import { Terminal, Shield, Code, ArrowRight, Github, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
        <div className="max-w-5xl w-full text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-green/10 border border-cyber-green/20 text-cyber-green text-xs font-mono uppercase tracking-widest"
          >
            <Terminal className="w-3 h-3" />
            <span>Status: Online & Securing the Web</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight"
          >
            Full Stack <span className="neon-text-green">Developer</span> <br />
            & Cyber <span className="neon-text-blue">Sentinel</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            I build robust digital experiences with a security-first mindset. 
            Bridging the gap between creative web development and defensive cybersecurity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link to="/experience" className="cyber-button group flex items-center space-x-2">
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/contact" className="px-6 py-2 text-sm font-mono uppercase tracking-widest text-gray-400 hover:text-white transition-colors">
              Get In Touch
            </Link>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-cyber-green)_0%,_transparent_70%)] blur-[120px] opacity-10" />
        </div>
      </section>

      {/* Featured Section / Stats */}
      <section className="py-24 px-4 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Code, 
                title: "Modern Stack", 
                desc: "Expertise in React, Node.js, and modern cloud architectures.",
                color: "text-cyber-green"
              },
              { 
                icon: Shield, 
                title: "Security First", 
                desc: "Implementing OWASP standards and defensive coding patterns.",
                color: "text-cyber-blue"
              },
              { 
                icon: Terminal, 
                title: "Problem Solver", 
                desc: "Passionate about CTFs, bug hunting, and complex algorithms.",
                color: "text-cyber-purple"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card p-8 group"
              >
                <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto glass-card p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Shield className="w-32 h-32 text-cyber-green" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to secure your next project?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            I'm currently looking for new opportunities and collaborations. 
            Whether you have a question or just want to say hi, my inbox is always open.
          </p>
          <Link to="/contact" className="cyber-button">
            Initiate Handshake
          </Link>
        </div>
      </section>
    </div>
  );
}
