import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Palette, Sparkles, Video, Compass, Layers, Zap, ArrowUpRight } from 'lucide-react';
import {
  PERSONAL_INFO,
  CORE_DISCIPLINES,
  CREATIVE_STRENGTHS,
  TOOL_GROUPS,
  adiCharacterImg,
} from '../data/portfolioData';
import adiImage from '../assets/images/ADI.jpeg'
import { PageTransition } from '../components/PageTransition';
import { FadeInUp, StaggerContainer } from '../components/MotionWrapper';

export const AboutPage: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const getStrengthIcon = (
    icon: 'Palette' | 'Sparkles' | 'Video' | 'Compass' | 'Layers' | 'Zap'
  ) => {
    switch (icon) {
      case 'Palette':
        return <Palette className="w-4 h-4 text-sky-600" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-sky-600" />;
      case 'Video':
        return <Video className="w-4 h-4 text-sky-600" />;
      case 'Compass':
        return <Compass className="w-4 h-4 text-sky-600" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-sky-600" />;
      case 'Zap':
        return <Zap className="w-4 h-4 text-sky-600" />;
    }
  };

  return (
    <PageTransition>
      <div className="bg-white text-slate-900 min-h-screen pb-16">
        {/* Clean Sky-Blue + White Page Header */}
        <section className="bg-linear-to-b from-sky-50/90 to-white py-12 sm:py-16 border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-semibold text-sky-600">About ADI</div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
                Graphic Designer, AI Prompt Engineer & Junior Video Editor.
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                A focused look at who ADI is, how I approach visual work, and the creative tools I use every day.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10 sm:pt-12 space-y-14">
          {/* Personal Story & Anime Character Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <div className="cel-frame rounded-2xl p-2.5 w-full max-w-xs sm:max-w-sm">
                <div className="aspect-3/4 rounded-xl overflow-hidden bg-sky-50 border border-sky-100">
                  {!imgFailed ? (
                    <img
                      src={adiImage}
                      alt="Original anime-inspired character illustration for ADI"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-sky-50 text-sky-600 font-display font-bold text-2xl">
                      ADI
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-sky-600">Creative Focus</div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Clear communication through visual craft
                </h2>
              </div>

              <div className="space-y-3.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>{PERSONAL_INFO.aboutIntro}</p>
                <p>{PERSONAL_INFO.aboutSecondary}</p>
                <p>
                  Every project starts with understanding the idea clearly, organizing the composition with breathing room, and refining details until the final graphic, prompt direction, or short video feels clean and intentional.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold transition-all shadow-[3px_3px_0px_#bae6fd] flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Contact ADI</span>
                </Link>
                <Link
                  to="/graphic-design"
                  className="px-5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-sm font-semibold border border-sky-200 transition-colors"
                >
                  View Graphic Design
                </Link>
              </div>
            </div>
          </div>

          {/* Three Skill Pillars Breakdown */}
          <div className="pt-8 border-t border-sky-100 space-y-6">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-sky-600">Skill Structure</div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                What ADI Brings to Projects
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_DISCIPLINES.map((item) => (
                <div key={item.id} className="cel-frame rounded-2xl p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-sky-600">
                    <span>{item.roleLabel}</span>
                    <span className="tabular-nums">{item.number}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  <div className="pt-2">
                    <Link
                      to={item.route}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:text-sky-700"
                    >
                      <span>Explore Portfolio</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Creative Approach */}
          <div className="pt-8 border-t border-sky-100 space-y-6">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-sky-600">Approach</div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                How I Work
              </h2>
            </div>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CREATIVE_STRENGTHS.map((strength) => (
                <FadeInUp key={strength.title}>
                  <div className="p-5 rounded-2xl bg-sky-50/50 border border-sky-100 space-y-2.5 h-full">
                    <div className="w-9 h-9 rounded-xl bg-white border border-sky-200 flex items-center justify-center">
                      {getStrengthIcon(strength.icon)}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {strength.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {strength.desc}
                    </p>
                  </div>
                </FadeInUp>
              ))}
            </StaggerContainer>
          </div>

          {/* Practical Tools */}
          <div className="pt-8 border-t border-sky-100 space-y-6">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-sky-600">Toolkit</div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Software & Creative Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TOOL_GROUPS.map((group) => (
                <div key={group.category} className="cel-frame rounded-2xl p-6 space-y-3">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {group.category}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{group.summary}</p>
                  <ul className="pt-2 border-t border-sky-100 space-y-1.5">
                    {group.items.map((tool) => (
                      <li
                        key={tool}
                        className="text-sm font-medium text-slate-700 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
