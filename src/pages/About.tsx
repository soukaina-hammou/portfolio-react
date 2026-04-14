import { motion } from 'motion/react';
import { Shield, BookOpen, Target, Cpu } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-cyber-green font-mono text-sm uppercase tracking-[0.3em]">01. Background</h2>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Decoding My <span className="neon-text-blue">Journey</span>
            </h1>
          </div>

          <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
            <p>
              Hello! I'm a Full Stack Web Developer student with a deep-rooted fascination for the invisible layers of the internet. 
              My journey started with a simple "Hello World" in Python, which quickly evolved into a passion for building complex, 
              user-centric applications.
            </p>
            <p>
              But building wasn't enough. I wanted to understand how things break. This curiosity led me into the world of 
              <span className="text-cyber-green"> Cybersecurity</span>. I believe that in today's digital landscape, 
              security shouldn't be an afterthought—it should be the foundation.
            </p>
            <p>
              My goal is to create web applications that are not only beautiful and performant but also resilient against 
              modern threats. I spend my free time participating in CTFs, exploring network protocols, and keeping up with 
              the latest zero-day vulnerabilities.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="glass-card p-4 border-l-2 border-l-cyber-green">
              <h4 className="text-white font-bold mb-1">Education</h4>
              <p className="text-gray-500 text-sm">Full Stack Development Degree (In Progress)</p>
            </div>
            <div className="glass-card p-4 border-l-2 border-l-cyber-blue">
              <h4 className="text-white font-bold mb-1">Focus</h4>
              <p className="text-gray-500 text-sm">Web Security & Cloud Architecture</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-2xl overflow-hidden glass-card p-2 relative group">
            <div className="absolute inset-0 bg-cyber-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img 
              src="https://picsum.photos/seed/cyber/800/800" 
              alt="Profile" 
              className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-card p-4 shadow-2xl"
            >
              <Shield className="w-8 h-8 text-cyber-green" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-8 -left-8 glass-card p-4 shadow-2xl"
            >
              <Cpu className="w-8 h-8 text-cyber-blue" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Values Section */}
      <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { 
            icon: Target, 
            title: "Precision", 
            desc: "Writing clean, maintainable code that follows industry best practices and design patterns." 
          },
          { 
            icon: Shield, 
            title: "Integrity", 
            desc: "Prioritizing user data protection and ethical security practices in every line of code." 
          },
          { 
            icon: BookOpen, 
            title: "Growth", 
            desc: "Constantly learning new technologies and staying ahead of the evolving threat landscape." 
          }
        ].map((item, i) => (
          <div key={i} className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
              <item.icon className="w-8 h-8 text-cyber-green" />
            </div>
            <h3 className="text-xl font-bold">{item.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
