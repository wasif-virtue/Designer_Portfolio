import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';

interface ClickRipple {
  x: number;
  y: number;
  id: number;
}

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [cursorState, setCursorState] = useState<'default' | 'clickable' | 'view'>('default');
  const [cursorText, setCursorText] = useState('VIEW');
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const rippleCountRef = useRef(0);
  const mousePosRef = useRef({ x: -1000, y: -1000 });

  // Offscreen initial coordinates prevent corner glitches prior to genuine pointer movement
  const cursorX = useMotionValue(-1000);
  const cursorY = useMotionValue(-1000);

  const dotX = useSpring(cursorX, { stiffness: 900, damping: 42, mass: 0.04 });
  const dotY = useSpring(cursorY, { stiffness: 900, damping: 42, mass: 0.04 });

  const outerX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.12 });
  const outerY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.12 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isFinePointer || isTouch || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      if (x <= 0 && y <= 0) return;

      mousePosRef.current = { x, y };
      setHasMoved(true);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        cursorX.set(x);
        cursorY.set(y);
        return;
      }

      const viewTarget = target.closest('[data-cursor="view"]') as HTMLElement | null;
      const magneticTarget = target.closest('a, button, [role="button"], [data-magnetic]') as HTMLElement | null;
      const inputTarget = target.closest('input, textarea, select');

      if (viewTarget) {
        setCursorState('view');
        setCursorText(viewTarget.getAttribute('data-cursor-text') || 'VIEW');
        cursorX.set(x);
        cursorY.set(y);
      } else if (magneticTarget) {
        setCursorState('clickable');
        setCursorText('');
        // Gentle magnetic pull toward center of interactive element (max 5px)
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = Math.max(-5, Math.min(5, (centerX - x) * 0.14));
        const pullY = Math.max(-5, Math.min(5, (centerY - y) * 0.14));
        cursorX.set(x + pullX);
        cursorY.set(y + pullY);
      } else if (inputTarget) {
        setCursorState('clickable');
        setCursorText('');
        cursorX.set(x);
        cursorY.set(y);
      } else {
        setCursorState('default');
        setCursorText('');
        cursorX.set(x);
        cursorY.set(y);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicked(true);
      const x = e.clientX || mousePosRef.current.x;
      const y = e.clientY || mousePosRef.current.y;

      if (x > 0 && y > 0) {
        rippleCountRef.current += 1;
        const newId = rippleCountRef.current;
        setRipples((prev) => [...prev.slice(-2), { x, y, id: newId }]);
        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== newId));
        }, 380);
      }
    };

    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseEnter = (e: MouseEvent) => {
      if (e.clientX > 0 && e.clientY > 0) {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
        setHasMoved(true);
      }
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !hasMoved) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Inner Sky-Blue Core Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-20"
        initial={false}
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorState === 'view' ? 0 : 7,
          height: cursorState === 'view' ? 0 : 7,
          opacity: isVisible ? (cursorState === 'view' ? 0 : 1) : 0,
          scale: isClicked ? 0.72 : cursorState === 'clickable' ? 1.25 : 1,
          backgroundColor: cursorState === 'clickable' ? '#0284c7' : '#0ea5e9',
        }}
        transition={{ duration: 0.14 }}
      />

      {/* Outer Sky-Blue Floating Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-10 flex items-center justify-center border"
        initial={false}
        style={{
          x: outerX,
          y: outerY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorState === 'view' ? 62 : cursorState === 'clickable' ? 40 : 26,
          height: cursorState === 'view' ? 62 : cursorState === 'clickable' ? 40 : 26,
          scale: isClicked ? 0.88 : 1,
          opacity: isVisible ? 1 : 0,
          backgroundColor:
            cursorState === 'view'
              ? 'rgba(14, 165, 233, 0.94)'
              : cursorState === 'clickable'
              ? 'rgba(56, 189, 248, 0.14)'
              : 'rgba(14, 165, 233, 0.04)',
          borderColor:
            cursorState === 'view'
              ? 'rgba(255, 255, 255, 0.95)'
              : cursorState === 'clickable'
              ? 'rgba(14, 165, 233, 0.75)'
              : 'rgba(14, 165, 233, 0.45)',
          boxShadow:
            cursorState === 'view'
              ? '0 8px 20px rgba(14, 165, 233, 0.28)'
              : '0 0 0 transparent',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
      >
        <AnimatePresence>
          {cursorState === 'view' && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="font-display text-[10px] font-bold tracking-wider text-white uppercase select-none"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Single Tactile Sky-Blue Click Ripple */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          initial={{ opacity: 0.65, scale: 0.55 }}
          animate={{ opacity: 0, scale: 1.7 }}
          transition={{ duration: 0.34, ease: 'easeOut' }}
          style={{
            left: ripple.x,
            top: ripple.y,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="fixed w-7 h-7 rounded-full border border-sky-500/80 bg-sky-300/20 pointer-events-none"
        />
      ))}
    </div>
  );
};
