import { motion } from 'motion/react';
import { Mail, Send, Github, Linkedin, Twitter, MessageSquare } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form submission here
    alert('Message sent! (Simulation)');
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center space-y-4 mb-20">
        <h2 className="text-cyber-green font-mono text-sm uppercase tracking-[0.3em]">04. Contact</h2>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Establish <span className="neon-text-blue">Connection</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Have a project in mind or just want to chat about cybersecurity? 
          Drop me a message and I'll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="glass-card p-8 space-y-6">
            <h3 className="text-xl font-bold mb-4">Contact Details</h3>
            
            <div className="flex items-start space-x-4">
              <div className="p-3 rounded-lg bg-cyber-green/10 text-cyber-green">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-1">Email</p>
                <p className="text-white font-medium">hello@cyberdev.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 rounded-lg bg-cyber-blue/10 text-cyber-blue">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-1">Socials</p>
                <div className="flex space-x-4 pt-2">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-cyber-blue transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-cyber-purple transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 bg-cyber-green/5 border-cyber-green/20">
            <h4 className="text-cyber-green font-mono text-xs uppercase tracking-widest mb-2">Availability</h4>
            <p className="text-gray-400 text-sm">
              Currently open for internships, junior roles, and freelance security audits.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass-card p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Name</label>
                <input
                  required
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-green transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Email</label>
                <input
                  required
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-green transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Subject</label>
              <input
                required
                type="text"
                value={formState.subject}
                onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-green transition-colors"
                placeholder="Project Inquiry"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Message</label>
              <textarea
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyber-green transition-colors resize-none"
                placeholder="Your message here..."
              />
            </div>

            <button type="submit" className="cyber-button w-full flex items-center justify-center space-x-2">
              <span>Send Message</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
