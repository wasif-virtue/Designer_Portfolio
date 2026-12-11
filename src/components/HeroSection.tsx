import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Palette, Sparkles, Video, ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PERSONAL_INFO, CORE_DISCIPLINES, adiCharacterImg } from '../data/portfolioData';
import adiImage from '../assets/images/ADI.jpeg'

import { TiltCard } from './TiltCard';

interface HeroSectionProps {
  onScrollToWork?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToWork }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [shouldReduceMotion]);

  const getDisciplineIcon = (iconName: 'Palette' | 'Sparkles' | 'Video') => {
    switch (iconName) {
      case 'Palette':
        return <Palette className="w-4 h-4 text-sky-600" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-sky-600" />;
      case 'Video':
        return <Video className="w-4 h-4 text-sky-600" />;
    }
  };

  return (
    <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 bg-white text-slate-900 overflow-hidden border-b border-sky-100">
      {/* Subtle Sky-Blue Atmospheric Wash & Drifting Anime Clouds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 right-0 w-130 h-130 rounded-full bg-linear-to-bl from-sky-100/80 via-sky-50/50 to-transparent blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-105 h-105 rounded-full bg-linear-to-tr from-sky-100/60 via-sky-50/40 to-transparent blur-3xl" />

        {/* Cel-Shaded Studio Cloud Silhouette 1 */}
        <svg
          className="absolute top-12 right-[8%] w-44 h-20 text-sky-100/80 animate-cloud-slow hidden md:block"
          viewBox="0 0 200 90"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M35 72h130a22 22 0 0 0 4-43.6A32 32 0 0 0 108 16a28 28 0 0 0-52 10.5A23 23 0 0 0 35 72Z" />
        </svg>

        {/* Cel-Shaded Studio Cloud Silhouette 2 */}
        <svg
          className="absolute bottom-14 left-[4%] w-36 h-16 text-sky-100/70 animate-cloud-reverse hidden md:block"
          viewBox="0 0 200 90"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M35 72h130a22 22 0 0 0 4-43.6A32 32 0 0 0 108 16a28 28 0 0 0-52 10.5A23 23 0 0 0 35 72Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: ADI Identity, 3 Real Skills, Intro & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              {/* Clean Unboxed Skill Lead Line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-sky-700">
                <span>Graphic Designer</span>
                <span aria-hidden="true" className="text-sky-300">·</span>
                <span>AI Prompt Engineer</span>
                <span aria-hidden="true" className="text-sky-300">·</span>
                <span>Junior Video Editor</span>
              </div>

              {/* Balanced Headline */}
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight text-slate-900 leading-[1.1] text-balance max-w-2xl">
                Hi, I’m <span className="text-sky-500">ADEEL</span>.{' '}
                {PERSONAL_INFO.heroHeadline}
              </h1>

              {/* Short Meaningful Introduction */}
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                {PERSONAL_INFO.bioShort}
              </p>
            </motion.div>

            {/* Primary Portfolio Exploration Button + About Link */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              {onScrollToWork ? (
                <button
                  type="button"
                  onClick={onScrollToWork}
                  className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold transition-all shadow-[4px_4px_0px_#bae6fd] hover:shadow-[5px_5px_0px_#7dd3fc] flex items-center gap-2 group"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ) : (
                <Link
                  to="/graphic-design"
                  className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold transition-all shadow-[4px_4px_0px_#bae6fd] hover:shadow-[5px_5px_0px_#7dd3fc] flex items-center gap-2 group"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              )}

              <Link
                to="/about"
                className="px-5 py-3 rounded-xl bg-white hover:bg-sky-50 text-slate-800 hover:text-sky-700 text-sm font-semibold border border-slate-200 hover:border-sky-300 transition-colors flex items-center gap-1.5"
              >
                <span>About Me</span>
                <ArrowUpRight className="w-4 h-4 text-sky-500" />
              </Link>
            </motion.div>

            {/* Three Real Skills Quick Navigation */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2"
            >
              <div className="text-xs font-semibold text-slate-400 mb-3">
                Explore Dedicated Disciplines
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CORE_DISCIPLINES.map((discipline) => (
                  <Link
                    key={discipline.id}
                    to={discipline.route}
                    className="p-3.5 rounded-xl bg-sky-50/60 hover:bg-sky-50 border border-sky-100 hover:border-sky-300 transition-all group flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-lg bg-white border border-sky-100 flex items-center justify-center">
                        {getDisciplineIcon(discipline.iconName)}
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 transition-colors" />
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-sky-600">
                        {discipline.roleLabel}
                      </div>
                      <div className="font-display text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                        {discipline.title}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Original ADI Cel-Shaded Anime Character Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-sm relative"
            >
              {/* Soft Sky-Blue Halo */}
              <div className="absolute -inset-3 rounded-3xl bg-linear-to-tr from-sky-200/50 via-sky-100/30 to-transparent blur-2xl pointer-events-none" />

              <TiltCard maxTilt={4} liftPx={-3} className="relative z-10">
                <div className="cel-frame rounded-2xl p-3 bg-white relative">
                  {/* Cel-Shaded Storyboard Corner Ticks */}
                  <span className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-sky-500 rounded-tl-sm pointer-events-none" />
                  <span className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-sky-500 rounded-br-sm pointer-events-none" />

                  <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-sky-50 border border-sky-100">
                    {!imgFailed ? (
                      <img
                        src={adiImage}
                        alt="Original cel-shaded anime character illustration representing ADI"
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-linear-to-b from-sky-50 to-white">
                        <div className="w-16 h-16 rounded-2xl bg-sky-500 text-white font-display font-extrabold text-2xl flex items-center justify-center shadow-[4px_4px_0px_#bae6fd] mb-3">
                          ADI
                        </div>
                        <p className="text-xs font-medium text-sky-700">
                          Original Creative Identity
                        </p>
                      </div>
                    )}

                    {/* Measured Bottom Gradient Scrim + Studio Identity */}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-slate-900/75 via-slate-900/30 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-sm border border-sky-100 flex items-center justify-between">
                      <div>
                        <div className="font-display text-sm font-bold text-slate-900 leading-tight">
                          {PERSONAL_INFO.brand}
                        </div>
                        <div className="text-[11px] font-medium text-sky-600 leading-tight">
                          Graphic · AI Prompts · Video
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500">
                        Studio Edition
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* Gentle Floating Parallax Tag (Desktop Only) */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        x: mousePos.x * -7,
                        y: mousePos.y * -6,
                      }
                }
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                className="hidden sm:flex absolute -top-3 -left-4 z-20 px-3 py-2 rounded-xl bg-white border border-sky-200 shadow-[3px_3px_0px_#bae6fd] items-center gap-2 pointer-events-none"
              >
                <Palette className="w-3.5 h-3.5 text-sky-600" />
                <span className="text-xs font-semibold text-slate-800">Visual Craft</span>
              </motion.div>

              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        x: mousePos.x * 7,
                        y: mousePos.y * 6,
                      }
                }
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                className="hidden sm:flex absolute -bottom-3 -right-3 z-20 px-3 py-2 rounded-xl bg-white border border-sky-200 shadow-[3px_3px_0px_#bae6fd] items-center gap-2 pointer-events-none"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span className="text-xs font-semibold text-slate-800">AI Direction</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Clean Scroll Anchor */}
        {onScrollToWork && (
          <div className="mt-10 pt-5 border-t border-sky-100 flex justify-center">
            <button
              type="button"
              onClick={onScrollToWork}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-sky-600 transition-colors"
            >
              <span>Scroll to Selected Work</span>
              <ArrowDown className="w-3.5 h-3.5 text-sky-500" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
