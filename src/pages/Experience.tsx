import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, ExternalLink, Github, Award } from 'lucide-react';

const experiences = [
  {
    type: 'project',
    title: 'SecureAuth Dashboard',
    date: 'Jan 2026 - Present',
    location: 'Open Source',
    description: 'A full-stack authentication system featuring multi-factor authentication, session management, and brute-force protection.',
    tags: ['React', 'Node.js', 'Redis', 'Security'],
    link: '#',
    github: '#'
  },
  {
    type: 'event',
    title: 'Regional Job Dating',
    date: 'Nov 2025',
    location: 'Tech Hub Center',
    description: 'Participated in a high-speed networking event, pitching my skills to top tech companies and security firms.',
    tags: ['Networking', 'Professional Development'],
    icon: Briefcase
  },
  {
    type: 'milestone',
    title: 'Cybersecurity Bootcamp',
    date: 'Aug 2025 - Oct 2025',
    location: 'Online / Intensive',
    description: 'Completed a 3-month intensive program focused on penetration testing, network defense, and incident response.',
    tags: ['Pentesting', 'Network Defense', 'Certification'],
    icon: Award
  },
  {
    type: 'project',
    title: 'Vulnerability Scanner',
    date: 'June 2025',
    location: 'Personal Project',
    description: 'Developed a lightweight web vulnerability scanner that checks for common misconfigurations and outdated headers.',
    tags: ['Python', 'Web Security', 'Automation'],
    github: '#'
  },
  {
    type: 'event',
    title: 'Data Center Visit',
    date: 'May 2025',
    location: 'Cloud Infrastructure Site',
    description: 'Explored physical security measures and infrastructure management at a Tier 4 data center.',
    tags: ['Infrastructure', 'Physical Security'],
    icon: MapPin
  }
];

export default function Experience() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center space-y-4 mb-20">
        <h2 className="text-cyber-green font-mono text-sm uppercase tracking-[0.3em]">03. Timeline</h2>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Experience & <span className="neon-text-blue">Milestones</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A log of my professional growth, key projects, and industry events.
        </p>
      </div>

      <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
          >
            {/* Dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-cyber-dark text-cyber-green shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 -translate-x-1/2">
              {exp.icon ? <exp.icon className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />}
            </div>

            {/* Content */}
            <div className="w-[calc(100%-4rem)] md:w-[45%] glass-card p-6 ml-12 md:ml-0 hover:border-cyber-green/30 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                <div className="font-mono text-xs text-cyber-green uppercase tracking-widest">{exp.date}</div>
                <div className="flex items-center space-x-2 text-gray-500 text-xs">
                  <MapPin className="w-3 h-3" />
                  <span>{exp.location}</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-2 text-white">{exp.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {exp.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {exp.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 rounded bg-white/5 text-[10px] font-mono text-gray-500 uppercase">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                {exp.github && (
                  <a href={exp.github} className="text-gray-500 hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {exp.link && (
                  <a href={exp.link} className="text-gray-500 hover:text-cyber-green transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
