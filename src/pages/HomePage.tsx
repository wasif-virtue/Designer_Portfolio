import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Palette, Sparkles, Video, Send } from 'lucide-react';
import { PERSONAL_INFO, CORE_DISCIPLINES, PROJECTS } from '../data/portfolioData';
import { Project, RoleCategory } from '../types';
import { PageTransition } from '../components/PageTransition';
import { HeroSection } from '../components/HeroSection';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { FadeInUp, StaggerContainer } from '../components/MotionWrapper';

export const HomePage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | RoleCategory>('all');

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const visibleProjects =
    activeFilter === 'all'
      ? featuredProjects
      : PROJECTS.filter((p) => p.category === activeFilter);

  const scrollToWork = () => {
    const el = document.getElementById('featured-work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getDisciplineIcon = (iconName: 'Palette' | 'Sparkles' | 'Video') => {
    switch (iconName) {
      case 'Palette':
        return <Palette className="w-5 h-5 text-sky-600" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-sky-600" />;
      case 'Video':
        return <Video className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <PageTransition>
      <div className="bg-white text-slate-900">
        {/* 1. Hero Section */}
        <HeroSection onScrollToWork={scrollToWork} />

        {/* 2. Concise About Preview */}
        <section className="py-14 sm:py-16 bg-white border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <FadeInUp>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="text-xs font-semibold text-sky-600">About ADI</div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                    Creative visuals guided by clarity, prompt craft, and motion.
                  </h2>
                </div>

                <div className="lg:col-span-7 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>{PERSONAL_INFO.aboutIntro}</p>
                  <p>{PERSONAL_INFO.aboutSecondary}</p>
                  <div className="pt-1">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors group"
                    >
                      <span>Read more about ADI</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>

        {/* 3. Three Core Disciplines */}
        <section className="py-14 sm:py-16 bg-sky-50/50 border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <FadeInUp>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-sky-600">Core Skills</div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Three Focused Disciplines
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 max-w-md">
                  Dedicated portfolio spaces for Graphic Design, AI Prompt Engineering, and Junior Video Editing.
                </p>
              </div>
            </FadeInUp>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_DISCIPLINES.map((discipline) => (
                <FadeInUp key={discipline.id}>
                  <div className="cel-frame rounded-2xl p-6 flex flex-col justify-between h-full">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center">
                          {getDisciplineIcon(discipline.iconName)}
                        </div>
                        <span className="font-display text-xs font-bold text-sky-600 tabular-nums">
                          {discipline.number}
                        </span>
                      </div>

                      <div>
                        <div className="text-xs font-medium text-sky-600 mb-0.5">
                          {discipline.roleLabel}
                        </div>
                        <h3 className="font-display text-xl font-bold text-slate-900">
                          {discipline.title}
                        </h3>
                      </div>

                      <p className="text-slate-600 text-sm leading-relaxed">
                        {discipline.description}
                      </p>

                      <div className="text-xs text-slate-500 pt-1">
                        {discipline.focusAreas.join(' · ')}
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-sky-100">
                      <Link
                        to={discipline.route}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors group"
                      >
                        <span>Open {discipline.title.replace('Junior ', '')} Page</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* 4. Featured Portfolio Preview */}
        <section id="featured-work" className="py-14 sm:py-16 bg-white border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-sky-600">Portfolio Selection</div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Featured Work & Slots
                </h2>
              </div>

              {/* Clean Segmented Filter Controls */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-sky-50 border border-sky-100 overflow-x-auto max-w-full">
                {[
                  { id: 'all', label: 'Featured' },
                  { id: 'graphic', label: 'Graphic Design' },
                  { id: 'ai', label: 'AI Prompts' },
                  { id: 'video', label: 'Video Editing' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id as 'all' | RoleCategory)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      activeFilter === tab.id
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'text-slate-600 hover:text-sky-700 hover:bg-white/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>

            {/* Direct Page Switcher Bar */}
            <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-sky-50/70 border border-sky-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm font-semibold text-slate-800">
                Explore each portfolio category on its dedicated page:
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to="/graphic-design"
                  className="px-4 py-2 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-700 transition-colors whitespace-nowrap"
                >
                  Graphic Design
                </Link>
                <Link
                  to="/ai-prompt-engineering"
                  className="px-4 py-2 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-700 transition-colors whitespace-nowrap"
                >
                  AI Prompt Engineering
                </Link>
                <Link
                  to="/video-editing"
                  className="px-4 py-2 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-700 transition-colors whitespace-nowrap"
                >
                  Video Editing
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Clean Sky-Blue + White Collaboration CTA */}
        <section className="py-14 sm:py-16 bg-sky-50/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <FadeInUp>
              <div className="cel-frame rounded-3xl p-8 sm:p-12 bg-white text-center relative overflow-hidden">
                <div className="max-w-xl mx-auto space-y-4">
                  <div className="text-xs font-semibold text-sky-600">
                    Start a Conversation
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                    Have a graphic, AI prompt, or video edit in mind?
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Reach out to ADI to discuss brand visuals, structured AI creative direction, or short-form video edits.
                  </p>
                  <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
                    <Link
                      to="/contact"
                      className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold transition-all shadow-[4px_4px_0px_#bae6fd] flex items-center gap-2"
                    >
                      <span>Contact ADI</span>
                      <Send className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/about"
                      className="px-5 py-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-sm font-semibold border border-sky-200 transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </PageTransition>
  );
};
