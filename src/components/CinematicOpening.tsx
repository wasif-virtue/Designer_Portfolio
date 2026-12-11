import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type CinematicOpeningProps = {
  onComplete: () => void;
};

export const CinematicOpening = ({ onComplete }: CinematicOpeningProps) => {
  const [stage, setStage] = useState<'enter' | 'sweep' | 'exit'>('enter');
  const [isExiting, setIsExiting] = useState(false);

  const handleFinish = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(onComplete, 260);
  }, [isExiting, onComplete]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        onComplete();
        return;
      }
    }

    // Fast < 1.5s Sky-Blue Anime Opening Reveal
    const sweepTimer = setTimeout(() => setStage('sweep'), 520);
    const exitTimer = setTimeout(() => {
      setStage('exit');
      handleFinish();
    }, 1150);

    const safetyTimer = setTimeout(() => {
      onComplete();
    }, 1500);

    return () => {
      clearTimeout(sweepTimer);
      clearTimeout(exitTimer);
      clearTimeout(safetyTimer);
    };
  }, [onComplete, handleFinish]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="adi-anime-opening"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-9999 bg-white text-slate-900 flex items-center justify-center overflow-hidden select-none"
          onClick={handleFinish}
          role="dialog"
          aria-label="ADI Portfolio Opening"
        >
          {/* Soft Sky-Blue Anime Studio Aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: stage === 'sweep' ? 0.5 : 0.75,
              scale: stage === 'sweep' ? 1.18 : 1,
            }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-105 h-105 sm:w-140 sm:h-140 rounded-full bg-linear-to-tr from-sky-200/70 via-sky-100/50 to-transparent blur-[70px] pointer-events-none"
          />

          {/* Crisp Cel-Shaded Storyboard Corner Ticks */}
          <div className="absolute inset-6 sm:inset-10 pointer-events-none">
            <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-sky-400/70" />
            <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-sky-400/70" />
            <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-sky-400/70" />
            <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-sky-400/70" />
          </div>

          {/* Center ADI Cel-Shaded Reveal */}
          <div className="relative z-10 px-6 flex flex-col items-center text-center max-w-lg">
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              animate={{
                opacity: stage === 'exit' ? 0 : 1,
                y: 0,
                scale: 1,
              }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-500 text-white font-display font-extrabold text-xl flex items-center justify-center shadow-[4px_4px_0px_#bae6fd] mb-4">
                A
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                ADI
              </h1>

              {/* Sky-Blue Brush Line Sweep */}
              <div className="relative w-44 sm:w-56 h-0.5 bg-sky-100 rounded-full overflow-hidden my-3.5">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-linear-to-r from-sky-400 via-sky-500 to-sky-600 origin-left"
                />
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-600 tracking-wide">
                Graphic Designer · AI Prompt Engineer · Junior Video Editor
              </p>
            </motion.div>
          </div>

          {/* Minimal Skip Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleFinish();
            }}
            className="absolute bottom-6 right-6 z-30 px-4 py-2 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-semibold text-sky-700 transition-colors"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
