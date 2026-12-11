import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-slate-900 border-t border-sky-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* ADI Branding & Short Closing Statement */}
          <div className="space-y-2 max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <span className="w-8 h-8 rounded-lg bg-sky-500 text-white font-display font-extrabold text-sm flex items-center justify-center shadow-[2px_2px_0px_#bae6fd] group-hover:bg-sky-600 transition-colors">
                A
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors">
                {PERSONAL_INFO.brand}
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed">
              Graphic Designer, AI Prompt Engineer & Junior Video Editor. {PERSONAL_INFO.closingStatement}
            </p>
          </div>

          {/* Simple Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600"
          >
            <Link to="/" className="hover:text-sky-600 transition-colors whitespace-nowrap">
              Home
            </Link>
            <Link to="/about" className="hover:text-sky-600 transition-colors whitespace-nowrap">
              About
            </Link>
            <Link
              to="/graphic-design"
              className="hover:text-sky-600 transition-colors whitespace-nowrap"
            >
              Graphic Design
            </Link>
            <Link
              to="/ai-prompt-engineering"
              className="hover:text-sky-600 transition-colors whitespace-nowrap"
            >
              AI Prompt Engineering
            </Link>
            <Link
              to="/video-editing"
              className="hover:text-sky-600 transition-colors whitespace-nowrap"
            >
              Video Editing
            </Link>
            <Link to="/contact" className="hover:text-sky-600 transition-colors whitespace-nowrap">
              Contact
            </Link>
          </nav>

          {/* Verified Email & Scroll Top */}
          <div className="flex items-center gap-3 self-stretch sm:self-auto justify-between sm:justify-end">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-medium text-sky-700 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{PERSONAL_INFO.email}</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="min-w-10 min-h-10 rounded-xl bg-white border border-slate-200 hover:border-sky-400 hover:text-sky-600 text-slate-700 flex items-center justify-center transition-colors"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.brand}. All rights reserved.</span>
          <span>Sky Blue & Pure White Creative Universe</span>
        </div>
      </div>
    </footer>
  );
};
