import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Terminal, Copy, Check, Send, Sliders, Compass } from 'lucide-react';
import { PROJECTS, AI_WORKFLOW_EXAMPLES } from '../data/portfolioData';
import { Project } from '../types';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { FadeInUp } from '../components/MotionWrapper';

export const AIPromptEngineeringPage: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const aiProjects = PROJECTS.filter((p) => p.category === 'ai');

  const handleCopyPrompt = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const stages = [
    { step: '01', title: 'Idea', desc: 'Clarify creative goal and mood' },
    { step: '02', title: 'Structure', desc: 'Organize prompt constraints' },
    { step: '03', title: 'Direction', desc: 'Set style, lighting & framing' },
    { step: '04', title: 'Iteration', desc: 'Test variations deliberately' },
    { step: '05', title: 'Refinement', desc: 'Fix artifacts & tighten cues' },
    { step: '06', title: 'Result', desc: 'Polished creative output' },
  ];

  return (
    <PageTransition>
      <div className="bg-white text-slate-900 min-h-screen pb-16">
        {/* Clean Sky-Blue + White Header */}
        <section className="bg-gradient-to-b from-sky-50/90 to-white py-12 sm:py-16 border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-semibold text-sky-600">
                Portfolio · Specialization
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                AI Prompt Engineering
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Structured prompt architecture and iterative direction to guide generative models toward cohesive artwork, visual concepts, and clear creative results.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-8 sm:pt-10 space-y-12">
          {/* Prompt Methodology & 6-Stage Cycle */}
          <div className="cel-frame rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-600">
                <Sparkles className="w-4 h-4" />
                <span>Prompt Methodology</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Turning ideas into repeatable, structured AI instructions
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Instead of relying on trial-and-error keywords, I break creative goals into clear subject cues, palette constraints, framing rules, and iterative refinement passes.
              </p>
            </div>

            <div className="pt-4 border-t border-sky-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {stages.map((item) => (
                <div
                  key={item.step}
                  className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-100 space-y-1"
                >
                  <div className="font-display text-xs font-bold text-sky-600 tabular-nums">
                    {item.step}
                  </div>
                  <div className="font-display text-sm font-bold text-slate-900">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-600 leading-snug">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Core Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center text-sky-600">
                <Terminal className="w-4 h-4" />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Prompt Architecture
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Structuring subject hierarchy, camera perspective, lighting parameters, and negative constraints clearly.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center text-sky-600">
                <Sliders className="w-4 h-4" />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Iterative Refinement
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Diagnosing visual inconsistencies and tightening prompt wording until outputs stay on brief.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center text-sky-600">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Visual Concept Direction
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Guiding generative tools to produce cohesive moodboards, graphic elements, and visual themes.
              </p>
            </div>
          </div>

          {/* AI Projects & Placeholders */}
          <div className="space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-sky-600">Showcase & Studies</div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Prompt-Directed Visuals
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aiProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setActiveProject}
                />
              ))}
            </div>
          </div>

          {/* Copyable Prompt Workflows */}
          <div className="space-y-5 pt-6 border-t border-sky-100">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-sky-600">Workflow Examples</div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Sample Prompt Frameworks
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {AI_WORKFLOW_EXAMPLES.map((wf) => (
                <div key={wf.id} className="cel-frame rounded-2xl p-6 space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {wf.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{wf.technique}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(wf.id, wf.promptExample)}
                      className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-semibold text-sky-700 transition-colors flex items-center gap-1.5 shrink-0"
                    >
                      {copiedId === wf.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {wf.concept}
                  </p>

                  <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-100 text-xs text-slate-700 leading-relaxed">
                    {wf.promptExample}
                  </div>

                  <div className="text-xs font-medium text-sky-700">{wf.outcomeNote}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <FadeInUp>
            <div className="cel-frame rounded-2xl p-6 sm:p-8 bg-sky-50/60 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Need structured AI prompt direction?
                </h2>
                <p className="text-slate-600 text-sm">
                  Get custom prompt systems tailored for consistent visual concepts and creative workflows.
                </p>
              </div>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold transition-all shadow-[3px_3px_0px_#bae6fd] whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request AI Prompt Work</span>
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
