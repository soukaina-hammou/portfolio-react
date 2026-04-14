import { motion } from 'motion/react';
import { 
  Code, Database, Globe, Shield, Terminal, 
  Cpu, Lock, Search, Server, Layers 
} from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Globe,
    color: "text-cyber-blue",
    skills: [
      { name: "React", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Next.js", level: 80 },
      { name: "Framer Motion", level: 75 },
    ]
  },
  {
    title: "Backend & Database",
    icon: Server,
    color: "text-cyber-purple",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 80 },
      { name: "PostgreSQL", level: 75 },
      { name: "MongoDB", level: 80 },
      { name: "Redis", level: 60 },
    ]
  },
  {
    title: "Cybersecurity Tools",
    icon: Shield,
    color: "text-cyber-green",
    skills: [
      { name: "Wireshark", level: 70 },
      { name: "Burp Suite", level: 65 },
      { name: "Metasploit", level: 60 },
      { name: "Nmap", level: 85 },
      { name: "Linux (Kali/Parrot)", level: 90 },
    ]
  },
  {
    title: "Security Concepts",
    icon: Lock,
    color: "text-red-500",
    skills: [
      { name: "OWASP Top 10", level: 85 },
      { name: "Penetration Testing", level: 70 },
      { name: "Cryptography", level: 65 },
      { name: "Network Security", level: 80 },
      { name: "Identity Management", level: 75 },
    ]
  }
];

export default function Skills() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center space-y-4 mb-20">
        <h2 className="text-cyber-green font-mono text-sm uppercase tracking-[0.3em]">02. Expertise</h2>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Technical <span className="neon-text-green">Arsenal</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A comprehensive overview of my development stack and security toolkit. 
          Always evolving, always learning.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-8 relative overflow-hidden"
          >
            <div className="flex items-center space-x-4 mb-8">
              <div className={`p-3 rounded-lg bg-white/5 ${category.color}`}>
                <category.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">{category.title}</h3>
            </div>

            <div className="space-y-6">
              {category.skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm font-mono uppercase tracking-wider">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className={category.color}>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                      className={`h-full bg-current ${category.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {/* Background Icon */}
            <category.icon className={`absolute -bottom-8 -right-8 w-32 h-32 opacity-5 ${category.color}`} />
          </motion.div>
        ))}
      </div>

      {/* Additional Tools Grid */}
      <div className="mt-20">
        <h3 className="text-center text-gray-500 font-mono text-xs uppercase tracking-[0.3em] mb-12">Other Tools & Technologies</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            "Docker", "Git", "AWS", "Firebase", "Vite", "Jest", "Postman", "Figma", "VS Code", "Zsh"
          ].map((tool) => (
            <span 
              key={tool}
              className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-sm font-mono hover:border-cyber-green hover:text-cyber-green transition-all cursor-default"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
