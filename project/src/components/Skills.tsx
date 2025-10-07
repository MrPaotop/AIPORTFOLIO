import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

interface MediaItem {
  type: 'image' | 'video';
  url: string;
}

interface Skill {
  id: string;
  title: string;
  description: string;
  image: string;
  media: MediaItem[];
}

const skills: Skill[] = [
  {
    id: 'photorealistic-ai-humans',
    title: 'Photorealistic AI Humans',
    description:
      'Create lifelike AI-generated human characters with stunning detail and realism, capturing natural expressions, skin textures, and lighting for production-ready visuals.',
    image: 'https://cdnb.artstation.com/p/assets/images/images/091/903/373/medium/pao-robert-freepik-closeup-portrait-of-a-woman-with-fair-skin-and-fre-88824.webp?1758126986',
    media: [
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/091/903/373/large/pao-robert-freepik-closeup-portrait-of-a-woman-with-fair-skin-and-fre-88824.webp?1758126986' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/091/903/328/large/pao-robert-freepik-closeup-portrait-of-a-young-man-with-ivory-skin-an-88805.webp?1758126893' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/091/903/371/large/pao-robert-freepik-a-model-wearing-a-fluffy-coat-detailed-facial-feat-88825.webp?1758126980' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/091/903/325/large/pao-robert-freepik-bust-portrait-of-a-rugged-man-with-tanned-skin-sun-88801.webp?1758126873' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/091/903/372/large/pao-robert-freepik-closeup-portrait-of-a-woman-in-her-late-twenties-w-88826.webp?1758126983' },
    ],
  },
  {
    id: 'capsule-ads',
    title: 'AI Capsule Ads',
    description:
      'Produce entire images or videos from scratch, merging imagination with AI for fully original creations.',
    image: 'https://cdnb.artstation.com/p/assets/images/images/092/361/231/large/pao-robert-freepik-the-logo-in-3d-felt-inside-the-cake-49491.jpg?1759415454',
    media: [
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/092/361/231/large/pao-robert-freepik-the-logo-in-3d-felt-inside-the-cake-49491.jpg?1759415454' },
      { type: 'video', url: 'http://cdn.artstation.com/p/video_sources/002/839/866/jacquemus-spec-x.mp4' },
    ],
  },
  {
    id: 'professional-photo-campaigns',
    title: 'AI Generated Professional Photos',
    description:
      'Deliver stunning, production-ready photo campaigns with AI-generated models, settings, and creative direction.',
    image: 'https://cdnb.artstation.com/p/assets/images/images/091/903/577/large/pao-robert-freepik-do-a-comme-des-garons-editiorial-fashion-photoshoo-4294.webp?1758127373',
    media: [
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/091/903/577/large/pao-robert-freepik-do-a-comme-des-garons-editiorial-fashion-photoshoo-4294.webp?1758127373' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/091/903/573/large/pao-robert-freepik-do-a-marni-editiorial-fashion-photoshoot-4296.webp?1758127366' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/091/903/746/large/pao-robert-freepik-do-a-sacai-editiorial-fashion-photoshoot-88817.webp?1758127634' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/091/903/570/large/pao-robert-freepik-do-a-gucci-editiorial-fashion-photoshoot-6695.webp?1758127363' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/091/903/583/large/pao-robert-freepik-do-a-comme-des-garons-editiorial-fashion-photoshoo-4295.webp?1758127376' },
    ],
  },
  {
    id: 'creative-design-transformations',
    title: 'AI Design Transformations',
    description:
      'Transform ordinary designs into extraordinary visuals through AI-powered creative enhancements and artistic reimagination.',
    image: 'https://cdna.artstation.com/p/assets/images/images/092/364/758/large/pao-robert-freepik-details-ultra-close-up-shot-warm-lights-on-backgro-71243.jpg?1759421746',
    media: [
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/092/364/758/large/pao-robert-freepik-details-ultra-close-up-shot-warm-lights-on-backgro-71243.jpg?1759421746' },
      { type: 'video', url: 'https://cdn.artstation.com/p/video_sources/002/864/461/freepik-camera-is-static-beautiful-light-switch-revealing-71240.mp4' },
      { type: 'video', url: 'https://cdn.artstation.com/p/video_sources/002/864/473/fbag2.mp4' },
      { type: 'video', url: 'https://cdn.artstation.com/p/video_sources/002/864/472/fbag1.mp4' },
    ],
  },
  {
    id: 'realistic-cinematic-shots',
    title: 'AI Realistic Cinematic Shots',
    description:
      'Create breathtaking cinematic sequences with photorealistic quality, perfect lighting, and professional camera work that rivals high-end film production.',
    image: 'https://cdnb.artstation.com/p/assets/images/images/092/362/549/large/pao-robert-freepik-a-fashionstyled-portrait-of-a-model-wrapped-in-tra-49494.jpg?1759417476',
    media: [
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/092/362/549/large/pao-robert-freepik-a-fashionstyled-portrait-of-a-model-wrapped-in-tra-49494.jpg?1759417476' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/092/362/554/large/pao-robert-freepik-a-model-wearing-a-fluffy-coat-detailed-facial-feat-49495.jpg?1759417484' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/092/362/558/large/pao-robert-freepik-cinematic-still-image-glowing-portrait-in-a-surrea-49493.jpg?1759417490' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/092/362/561/large/pao-robert-freepik-a-fashionstyled-portrait-of-a-model-standing-again-49492.jpg?1759417500' },
      { type: 'video', url: 'https://res.cloudinary.com/dtxh3gjgn/video/upload/v1/hero-video_dboq8g.mp4' },
    ],
  },
  {
    id: 'seamless-product-integration',
    title: 'AI Product Integration',
    description:
      'Enhance, adjust, and creatively manipulate images with AI-driven techniques for polished, high-impact visuals.',
    image: 'https://cdnb.artstation.com/p/assets/images/images/092/475/667/small/pao-robert-minia-product.jpg?1759770931',
    media: [
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/091/903/812/large/pao-robert-freepik-i-want-the-product-to-floating-in-the-space-like-v-88823.jpg?1758127749' },
      { type: 'image', url: 'https://media.carrefour.fr/medias/a2ab6c7ac24e4f3f862ebed64d8724ee/p_540x540/03770037280023_C1N1_s03.png' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/091/903/808/large/pao-robert-freepik-aerial-top-shot-professionnal-photoshoot-the-produ-88822.jpg?1758127740' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/091/903/809/large/pao-robert-freepik-i-want-the-product-at-the-beach-like-viral-x-88821.jpg?1758127743' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/091/903/811/large/pao-robert-freepik-i-want-the-product-during-a-summer-fest-like-viral-88820.jpg?1758127746' },
    ],
  },
  {
    id: 'custom-ai-avatar-styling',
    title: 'Custom AI Avatar Styling',
    description:
      'Apply visual styles from references paintings, films, or photographs onto an AI generated model for creative experimentation.',
    image: 'https://cdnb.artstation.com/p/assets/images/images/092/475/661/small/pao-robert-minia-product2.jpg?1759770908',
    media: [
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/092/364/465/large/pao-robert-freepik-i-want-img1to-wear-all-the-img2-for-a-profesionnal-64496.jpg?1759420981' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/092/475/858/large/pao-robert-freepik-full-body-shot-x-profesionnal-photography-of-the-28494.jpg?1759771295' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/092/364/207/large/pao-robert-styling.jpg?1759420411' },
      { type: 'image', url: 'https://cdnb.artstation.com/p/assets/images/images/092/364/199/large/pao-robert-styling2.jpg?1759420407' },
      { type: 'image', url: 'https://cdna.artstation.com/p/assets/images/images/092/364/360/large/pao-robert-freepik-i-want-img1to-wear-all-the-img2-for-a-profesionnal-64497.jpg?1759420752' },
    ],
  },
];

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [cardCarouselIndexes, setCardCarouselIndexes] = useState<Record<string, number>>({});

  const handlePrevious = () => {
    if (selectedSkill) {
      setCurrentMediaIndex((prev) =>
        prev === 0 ? selectedSkill.media.length - 1 : prev - 1
      );
    }
  };

  const handleNext = () => {
    if (selectedSkill) {
      setCurrentMediaIndex((prev) =>
        prev === selectedSkill.media.length - 1 ? 0 : prev + 1
      );
    }
  };

  const handleSkillClick = (skill: Skill) => {
    setSelectedSkill(skill);
    setCurrentMediaIndex(0);
  };

  return (
    <>
      <section id="skills" className="relative min-h-screen py-32 px-8 overflow-hidden">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-full h-full"
            style={{
              background: 'radial-gradient(circle, rgba(200,200,200,0.8) 0%, rgba(150,150,150,0.5) 15%, rgba(100,100,100,0.3) 30%, rgba(60,60,60,0.15) 45%, rgba(30,30,30,0.08) 60%, transparent 80%)',
              filter: 'blur(150px)'
            }}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="mb-24 text-center"
          >
            <h2 className="text-5xl md:text-6xl font-light text-white mb-6 tracking-tight">
              Capabilities
            </h2>
            <p className="text-lg text-[#CCCCCC] font-light tracking-wide">
              Transforming imagination into reality through AI
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-white/20 via-white/40 to-white/20 hidden md:block" />

            {skills.map((skill, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, x: isLeft ? -80 : 80, y: 40 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className={clsx(
                    "relative mb-16 md:mb-24 last:mb-0",
                    isLeft ? "md:pr-[55%]" : "md:pl-[55%]"
                  )}
                >
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                    className={clsx(
                      "absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-lg shadow-white/50 z-10 hidden md:block",
                      isLeft ? "right-[calc(50%-8px)]" : "left-[calc(50%-8px)]"
                    )}
                  />

                  {/* Card */}
                  <motion.div
                    whileHover={{ scale: 1.05, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="relative aspect-square overflow-hidden rounded-3xl shadow-2xl"
                style={{
                  backdropFilter: 'blur(40px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37), inset 0 2px 4px 0 rgba(255, 255, 255, 0.5), inset 0 -2px 4px 0 rgba(255, 255, 255, 0.2)'
                }}
              >
                <div className="absolute inset-0 bg-black" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={cardCarouselIndexes[skill.id] || 0}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    {skill.media[cardCarouselIndexes[skill.id] || 0]?.type === 'video' ? (
                      <video
                        src={skill.media[cardCarouselIndexes[skill.id] || 0]?.url}
                        className="w-full h-full object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : (
                      <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${skill.media[cardCarouselIndexes[skill.id] || 0]?.url || skill.image})` }}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {skill.media.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardCarouselIndexes(prev => ({
                          ...prev,
                          [skill.id]: ((prev[skill.id] || 0) - 1 + skill.media.length) % skill.media.length
                        }));
                      }}
                      className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-4 h-4 text-white" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardCarouselIndexes(prev => ({
                          ...prev,
                          [skill.id]: ((prev[skill.id] || 0) + 1) % skill.media.length
                        }));
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-4 h-4 text-white" />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                      {skill.media.map((_, mediaIndex) => (
                        <button
                          key={mediaIndex}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCardCarouselIndexes(prev => ({
                              ...prev,
                              [skill.id]: mediaIndex
                            }));
                          }}
                          className={clsx(
                            'w-1.5 h-1.5 rounded-full transition-all duration-300',
                            (cardCarouselIndexes[skill.id] || 0) === mediaIndex
                              ? 'bg-white w-6'
                              : 'bg-white/40 hover:bg-white/60'
                          )}
                          aria-label={`Go to image ${mediaIndex + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}

                <motion.button
                  onClick={() => handleSkillClick(skill)}
                  whileTap={{ scale: 0.98 }}
                  className={clsx(
                    'group absolute inset-0 cursor-pointer sound-hover',
                    'transition-all duration-500 transform-gpu'
                  )}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 via-white/10 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />

                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      background: 'radial-gradient(circle at center, rgba(255,255,255,0.25) 0%, transparent 70%)',
                    }}
                  />

                  <div className="relative z-10 h-full flex flex-col justify-end items-stretch">
                    <div className="w-full py-3 px-4" style={{
                      background: 'rgba(0, 0, 0, 0.85)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                    }}>
                      <h3 className="text-base sm:text-lg md:text-xl font-medium text-white tracking-tight text-left">
                        {skill.title}
                      </h3>
                    </div>
                  </div>
                </motion.button>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.8, y: 60, opacity: 0, rotateX: 15 }}
              animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.8, y: 60, opacity: 0, rotateX: 15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#111111]/90 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 backdrop-blur-sm hover:bg-white/10 transition-colors group"
                aria-label="Close modal"
              >
                <X className="w-6 h-6 text-[#CCCCCC] group-hover:text-white transition-colors" />
              </button>

              <div className="relative aspect-video bg-black/40 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMediaIndex}
                    initial={{ opacity: 0, scale: 1.1, x: 100 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9, x: -100 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {selectedSkill.media[currentMediaIndex].type === 'image' ? (
                      <img
                        src={selectedSkill.media[currentMediaIndex].url}
                        alt={selectedSkill.title}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <video
                        src={selectedSkill.media[currentMediaIndex].url}
                        className="w-full h-full object-contain"
                        controls
                        autoPlay
                        loop
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {selectedSkill.media.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevious}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 backdrop-blur-sm hover:bg-black/80 transition-colors group"
                      aria-label="Previous"
                    >
                      <ChevronLeft className="w-6 h-6 text-white" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 backdrop-blur-sm hover:bg-black/80 transition-colors group"
                      aria-label="Next"
                    >
                      <ChevronRight className="w-6 h-6 text-white" />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {selectedSkill.media.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentMediaIndex(index)}
                          className={clsx(
                            'w-2 h-2 rounded-full transition-all duration-300',
                            index === currentMediaIndex
                              ? 'bg-white w-8'
                              : 'bg-white/40 hover:bg-white/60'
                          )}
                          aria-label={`Go to slide ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="p-8 md:p-12 space-y-6">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl md:text-4xl font-light text-white tracking-tight"
                >
                  {selectedSkill.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-base md:text-lg text-[#CCCCCC] leading-relaxed font-light"
                >
                  {selectedSkill.description}
                </motion.p>
              </div>

              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
