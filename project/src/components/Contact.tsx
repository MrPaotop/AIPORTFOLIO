import { motion } from 'framer-motion';
import { Mail, Linkedin, Youtube, Instagram } from 'lucide-react';

interface SocialLink {
  icon: React.ReactNode;
  label: string;
  href: string;
}

const socialLinks: SocialLink[] = [
  {
    icon: <Mail className="w-6 h-6" />,
    label: 'Email',
    href: 'mailto:pao.lobsang.robert@gmail.com',
  },
  {
    icon: <Linkedin className="w-6 h-6" />,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pao-robert',
  },
  {
    icon: <Youtube className="w-6 h-6" />,
    label: 'YouTube',
    href: 'https://www.youtube.com/@paotop4177',
  },
  {
    icon: <Instagram className="w-6 h-6" />,
    label: 'Instagram',
    href: 'https://instagram.com/paotop_',
  },
];

export default function Contact() {
  return (
    <section className="relative bg-black py-24 px-8 border-t border-white/5 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div
          className="w-full h-full"
          style={{
            background: 'linear-gradient(to bottom, rgba(180,180,180,0.6) 0%, rgba(140,140,140,0.4) 20%, rgba(100,100,100,0.25) 40%, rgba(60,60,60,0.15) 60%, rgba(30,30,30,0.08) 80%, transparent 100%)',
            filter: 'blur(120px)'
          }}
        />
      </motion.div>
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4 tracking-tight">
            Let's Create Together
          </h2>
          <p className="text-lg text-[#CCCCCC] font-light">
            Available for creative agency collaborations and innovative projects
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center gap-8 mb-16"
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="group relative p-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              aria-label={link.label}
            >
              <div className="text-[#CCCCCC] group-hover:text-white transition-colors duration-300">
                {link.icon}
              </div>
              <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300" />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-[#CCCCCC]/60 font-light tracking-wide">
            © 2025 Pao ROBERT. All rights reserved.
          </p>
        </motion.div>
      </div>

    </section>
  );
}
