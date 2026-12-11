import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Copy, Check, Terminal, ArrowUpRight, Layers, Sparkles, Video } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
    setCopiedPrompt(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const handleCopyPrompt = () => {
    if (project.promptRecipe?.promptText) {
      navigator.clipboard.writeText(project.promptRecipe.promptText);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  const getCategoryTitle = () => {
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
        return <Layers className="w-7 h-7 text-sky-500" />;
      case 'ai':
        return <Sparkles className="w-7 h-7 text-sky-500" />;
      case 'video':
        return <Video className="w-7 h-7 text-sky-500" />;
    }
  };

  const showImage = Boolean(project.imageUrl) && !project.isPlaceholder && !imageError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/45 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="w-full max-w-3xl bg-white text-slate-900 rounded-2xl border-2 border-sky-200 shadow-2xl p-6 sm:p-8 relative my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 min-w-10 min-h-10 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-slate-700 hover:text-sky-700 flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Metadata & Title */}
        <div className="mb-5 pr-12 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-semibold text-sky-600">{getCategoryTitle()}</span>
            <span aria-hidden="true">·</span>
            <span>{project.subCategory}</span>
            {project.duration && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.duration}</span>
              </>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {project.title}
          </h2>
        </div>

        {/* Visual Frame */}
        <div className="aspect-16/10 rounded-xl overflow-hidden bg-sky-50 border border-sky-100 mb-6">
          {showImage ? (
            <img
              src={project.imageUrl}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-linear-to-br from-sky-50 via-white to-sky-100/70">
              <div className="w-14 h-14 rounded-2xl bg-white border border-sky-200 flex items-center justify-center mb-3 shadow-sm">
                {getPlaceholderIcon()}
              </div>
              <div className="font-display text-base font-bold text-slate-900">
                {project.placeholderLabel || 'Placeholder Showcase Slot'}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md">
                This slot is clearly marked as a placeholder for upcoming original work by ADI.
              </p>
            </div>
          )}
        </div>

        {/* Overview & Prompt Recipe */}
        <div className="space-y-5">
          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold text-sky-700">Project Overview</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {project.fullDescription || project.description}
            </p>
          </div>

          {project.promptRecipe && (
            <div className="p-4 sm:p-5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
                  <Terminal className="w-4 h-4" />
                  <span>Prompt Architecture</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-sky-100 border border-sky-200 text-xs font-semibold text-sky-700 transition-colors flex items-center gap-1.5"
                >
                  {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPrompt ? 'Copied' : 'Copy Prompt'}</span>
                </button>
              </div>

              <div className="p-3.5 rounded-lg bg-white border border-sky-100 text-xs text-slate-700 leading-relaxed select-all">
                {project.promptRecipe.promptText}
              </div>

              {project.promptRecipe.parameters && (
                <div className="text-xs text-slate-500">
                  Parameters: {project.promptRecipe.parameters}
                </div>
              )}

              {project.promptRecipe.workflowSteps && (
                <ul className="space-y-1 pt-1">
                  {project.promptRecipe.workflowSteps.map((step, idx) => (
                    <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="font-semibold text-sky-600 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Footer Metadata & Actions */}
          <div className="pt-4 border-t border-sky-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              Tools: <span className="font-medium text-slate-700">{project.tools.join(' · ')}</span>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
              >
                <span>Discuss Similar Work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
