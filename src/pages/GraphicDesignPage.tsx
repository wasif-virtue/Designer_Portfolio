import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Palette, Send, Layers, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { FadeInUp } from '../components/MotionWrapper';

export const GraphicDesignPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const graphicProjects = PROJECTS.filter((p) => p.category === 'graphic');
  const categories = ['ALL', 'Branding', 'Social Media', 'Thumbnails', 'Banners'];

  const filteredProjects =
    selectedCategory === 'ALL'
      ? graphicProjects
      : graphicProjects.filter(
          (p) => p.subCategory.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <PageTransition>
      <div className="bg-white text-slate-900 min-h-screen pb-16">
        {/* Clean Sky-Blue + White Page Header */}
        <section className="bg-gradient-to-b from-sky-50/90 to-white py-12 sm:py-16 border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-semibold text-sky-600">
                Portfolio · Primary Skill
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Graphic Design
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Visual identity graphics, social media carousels, thumbnails, and editorial layouts built with clear hierarchy and crisp cel-inspired visual balance.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-8 sm:pt-10 space-y-10">
          {/* Focus Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center shrink-0">
                <Palette className="w-4 h-4 text-sky-600" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-slate-900">
                  Brand & Social Visuals
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Clean color systems, typography, and announcement assets.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4 text-sky-600" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-slate-900">
                  Carousels & Framing
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Structured multi-slide storytelling and readable layouts.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-sky-600" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-slate-900">
                  Thumbnails & Posters
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Strong focal contrast engineered for instant clarity.
                </p>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-sky-100">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-sky-50 border border-sky-100 overflow-x-auto max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === cat
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-sky-700 hover:bg-white/70'
                  }`}
                >
                  {cat === 'ALL' ? 'All Graphic Work' : cat}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500 tabular-nums">
              Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {/* Visual Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
              />
            ))}
          </div>

          {/* Clean Sky-Blue + White CTA */}
          <FadeInUp>
            <div className="cel-frame rounded-2xl p-6 sm:p-8 bg-sky-50/60 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Looking for clean graphic design assets?
                </h2>
                <p className="text-slate-600 text-sm">
                  Let’s collaborate on brand visuals, social carousels, or custom thumbnails.
                </p>
              </div>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold transition-all shadow-[3px_3px_0px_#bae6fd] whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request Graphic Design</span>
              </Link>
            </div>
          </FadeInUp>
        </div>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </PageTransition>
  );
};
