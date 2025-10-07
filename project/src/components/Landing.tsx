import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Landing() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const scrollToSkills = () => {
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-60"
        >
          <source
            src="https://res.cloudinary.com/dtxh3gjgn/video/upload/V2SITESHOWREEL_wznyjr.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h1 className="mb-6 font-light tracking-tight text-white text-[clamp(3rem,10vw,6rem)] leading-[0.95]">
            Pao ROBERT
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-2xl tracking-[0.3em] text-[#CCCCCC] font-light uppercase"
          >
            Créateur Visuel en IA générative
          </motion.p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          onClick={scrollToSkills}
          className="absolute bottom-12 group cursor-pointer"
          aria-label="Scroll to skills"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs tracking-[0.2em] text-[#CCCCCC] uppercase font-medium">
              Scroll
            </span>
            <ChevronDown className="w-5 h-5 text-white opacity-60 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        </motion.button>
      </div>

      <div className="absolute inset-0 pointer-events-none bg-gradient-radial from-transparent to-[#0A0A0A]/50" />
    </section>
  );
}
