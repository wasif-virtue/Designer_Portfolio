import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown, Palette, Sparkles, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioDropdownOpen, setPortfolioDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setPortfolioDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPortfolioDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const portfolioRoutes = [
    {
      path: '/graphic-design',
      label: 'Graphic Design',
      icon: Palette,
      desc: 'Brand visuals, social creatives & thumbnails',
    },
    {
      path: '/ai-prompt-engineering',
      label: 'AI Prompt Engineering',
      icon: Sparkles,
      desc: 'Structured prompts & visual direction',
    },
    {
      path: '/video-editing',
      label: 'Video Editing',
      icon: Video,
      desc: 'Short-form cuts, captions & pacing',
    },
  ];

  const isPortfolioActive = portfolioRoutes.some((r) => r.path === location.pathname);

  return (
    <header
      className={`sticky top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-sky-100 ${
        scrolled ? 'shadow-sm shadow-sky-900/5' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md px-1"
          >
            <span className="w-7 h-7 rounded-lg bg-sky-500 text-white font-display font-extrabold text-sm flex items-center justify-center shadow-[2px_2px_0px_#bae6fd] group-hover:bg-sky-600 transition-colors">
              A
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors">
              ADI
            </span>
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-sky-600 font-semibold' : 'text-slate-600 hover:text-sky-600'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  {isActive && (
                    <motion.span
                      layoutId="adiActiveNav"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-sky-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-sky-600 font-semibold' : 'text-slate-600 hover:text-sky-600'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>About</span>
                  {isActive && (
                    <motion.span
                      layoutId="adiActiveNav"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-sky-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Portfolio Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setPortfolioDropdownOpen(true)}
              onMouseLeave={() => setPortfolioDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setPortfolioDropdownOpen((prev) => !prev)}
                aria-expanded={portfolioDropdownOpen}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors flex items-center gap-1.5 ${
                  isPortfolioActive
                    ? 'text-sky-600 font-semibold'
                    : 'text-slate-600 hover:text-sky-600'
                }`}
              >
                <span>Portfolio</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    portfolioDropdownOpen ? 'rotate-180 text-sky-600' : 'text-slate-400'
                  }`}
                />
                {isPortfolioActive && (
                  <motion.span
                    layoutId="adiActiveNav"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-sky-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {portfolioDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 z-50"
                  >
                    <div className="p-2 rounded-2xl bg-white border border-sky-200 shadow-lg shadow-sky-900/10 space-y-1">
                      {portfolioRoutes.map((route) => {
                        const Icon = route.icon;
                        const active = location.pathname === route.path;
                        return (
                          <Link
                            key={route.path}
                            to={route.path}
                            onClick={() => setPortfolioDropdownOpen(false)}
                            className={`p-2.5 rounded-xl flex items-start gap-3 transition-colors group ${
                              active
                                ? 'bg-sky-50 text-sky-700'
                                : 'hover:bg-sky-50/70 text-slate-800'
                            }`}
                          >
                            <div className="p-2 rounded-lg bg-sky-50 border border-sky-100 text-sky-600 group-hover:bg-sky-100 transition-colors shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-slate-900 group-hover:text-sky-700">
                                {route.label}
                              </div>
                              <div className="text-[11px] text-slate-500 line-clamp-1">
                                {route.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-sky-600 font-semibold' : 'text-slate-600 hover:text-sky-600'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Contact</span>
                  {isActive && (
                    <motion.span
                      layoutId="adiActiveNav"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-sky-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              to="/contact"
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-all shadow-[3px_3px_0px_#bae6fd] hover:shadow-[4px_4px_0px_#7dd3fc] flex items-center gap-1.5 group"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-700 hover:text-sky-600 hover:bg-sky-50 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-sky-100 bg-white overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              <div className="space-y-1">
                {[
                  { path: '/', label: 'Home' },
                  { path: '/about', label: 'About' },
                  { path: '/contact', label: 'Contact' },
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'bg-sky-50 text-sky-700 font-semibold'
                        : 'text-slate-700 hover:bg-sky-50/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-sky-100 space-y-1">
                <div className="px-3.5 pb-1 text-xs font-semibold text-sky-600">
                  Portfolio Pages
                </div>
                {portfolioRoutes.map((route) => {
                  const Icon = route.icon;
                  const active = location.pathname === route.path;
                  return (
                    <Link
                      key={route.path}
                      to={route.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-sky-50 text-sky-700 font-semibold'
                          : 'text-slate-700 hover:bg-sky-50/60'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>{route.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
