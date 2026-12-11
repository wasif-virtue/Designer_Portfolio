import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Film, Music, Send } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { FadeInUp } from '../components/MotionWrapper';

export const VideoEditingPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const videoProjects = PROJECTS.filter((p) => p.category === 'video');
  const categories = ['ALL', 'Short Form', 'Motion & Pacing'];

  const filteredProjects =
    selectedCategory === 'ALL'
      ? videoProjects
      : videoProjects.filter(
          (p) => p.subCategory.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <PageTransition>
      <div className="bg-white text-slate-900 min-h-screen pb-16">
        {/* Clean Sky-Blue + White Header */}
        <section className="bg-gradient-to-b from-sky-50/90 to-white py-12 sm:py-16 border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-semibold text-sky-600">
                Portfolio · Supporting Skill
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Junior Video Editing
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Short-form cuts, rhythmic pacing, readable animated captions, and clean visual assembly as my supporting creative skill.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-8 sm:pt-10 space-y-10">
          {/* Core Junior Video Capabilities */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center shrink-0">
                <Scissors className="w-4 h-4 text-sky-600" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-slate-900">
                  Short-Form Cuts
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Trimming clips cleanly for Reels, Shorts, and social feeds.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center shrink-0">
                <Film className="w-4 h-4 text-sky-600" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-slate-900">
                  Kinetic Captions
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Clear on-screen subtitles and clean title timing.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center shrink-0">
                <Music className="w-4 h-4 text-sky-600" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-slate-900">
                  Pacing & Audio Sync
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Aligning transitions and sound cues to keep momentum smooth.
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
                  {cat === 'ALL' ? 'All Video Edits' : cat}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500 tabular-nums">
              Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
              />
            ))}
          </div>

          {/* CTA Card */}
          <FadeInUp>
            <div className="cel-frame rounded-2xl p-6 sm:p-8 bg-sky-50/60 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Need clean short-form video edits?
                </h2>
                <p className="text-slate-600 text-sm">
                  Reach out for straightforward pacing, captions, and social-ready cuts.
                </p>
              </div>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold transition-all shadow-[3px_3px_0px_#bae6fd] whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request Video Editing</span>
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
