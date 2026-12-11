import React, { useState } from 'react';
import { ArrowRight, Image as ImageIcon, Layers, Sparkles, Video, Clock } from 'lucide-react';
import { Project } from '../types';
import { TiltCard } from './TiltCard';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const [imageError, setImageError] = useState(false);

  const getCategoryLabel = () => {
    switch (project.category) {
      case 'graphic':
        return 'Graphic Design';
      case 'ai':
        return 'AI Prompt Engineering';
      case 'video':
        return 'Video Editing';
    }
  };

  const getPlaceholderIcon = () => {
    switch (project.category) {
      case 'graphic':
        return <Layers className="w-6 h-6 text-sky-500" />;
      case 'ai':
        return <Sparkles className="w-6 h-6 text-sky-500" />;
      case 'video':
        return <Video className="w-6 h-6 text-sky-500" />;
    }
  };

  const showImage = Boolean(project.imageUrl) && !project.isPlaceholder && !imageError;

  return (
    <TiltCard maxTilt={3} liftPx={-3} className="h-full">
      <div
        role="button"
        tabIndex={0}
        data-cursor="view"
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        className="cel-frame rounded-2xl overflow-hidden flex flex-col justify-between h-full cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <div>
          {/* Large Visual Preview or Honest Placeholder Frame */}
          <div className="aspect-[16/10] relative overflow-hidden bg-sky-50 border-b border-sky-100">
            {showImage ? (
              <img
                src={project.imageUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-sky-50 via-white to-sky-100/60 relative">
                {/* Subtle Storyboard Crosshair Lines */}
                <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-sky-300" />
                <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-sky-300" />
                <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-sky-300" />
                <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-sky-300" />

                <div className="w-11 h-11 rounded-xl bg-white border border-sky-200 flex items-center justify-center mb-2.5 shadow-sm">
                  {imageError ? (
                    <ImageIcon className="w-5 h-5 text-sky-500" />
                  ) : (
                    getPlaceholderIcon()
                  )}
                </div>
                <div className="text-xs font-semibold text-sky-700">
                  {project.placeholderLabel || 'Showcase Placeholder'}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 max-w-[220px]">
                  Space reserved for upcoming original work
                </div>
              </div>
            )}

            {project.duration && (
              <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 border border-sky-100 text-[11px] font-semibold text-slate-800 tabular-nums shadow-sm">
                <Clock className="w-3 h-3 text-sky-600" />
                <span>{project.duration}</span>
              </div>
            )}
          </div>

          {/* Card Content with Unboxed Metadata */}
          <div className="p-5 sm:p-6 space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
              <span className="font-semibold text-sky-600">{getCategoryLabel()}</span>
              <span aria-hidden="true">·</span>
              <span>{project.subCategory}</span>
              {project.isPlaceholder && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-400">Placeholder</span>
                </>
              )}
            </div>

            <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
              {project.title}
            </h3>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>
        </div>

        {/* Card Footer */}
        <div className="px-5 sm:px-6 py-4 border-t border-sky-100/80 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 truncate">
            {project.tools.slice(0, 2).join(' · ')}
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 group-hover:text-sky-700 whitespace-nowrap shrink-0">
            <span>Inspect</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </TiltCard>
  );
};
