import React, { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Graphic Design',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <PageTransition>
      <div className="bg-white text-slate-900 min-h-screen pb-16">
        {/* Clean Sky-Blue + White Header */}
        <section className="bg-gradient-to-b from-sky-50/90 to-white py-12 sm:py-16 border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-semibold text-sky-600">Contact</div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Contact ADI
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Have a Graphic Design brief, AI Prompt Engineering request, or short-form Video Editing project? Send a message below or reach out directly by email.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10 sm:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Direct Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-sky-600">Direct Channels</div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Let’s talk about your project
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Share your goals, timeline, and what kind of creative support you need.
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="cel-frame rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-slate-400">Email</div>
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {PERSONAL_INFO.email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-semibold text-sky-700 transition-colors flex items-center gap-1.5 shrink-0"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="cel-frame rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-400">
                      Availability & Location
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {PERSONAL_INFO.location} · {PERSONAL_INFO.availability}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="cel-frame rounded-2xl p-6 sm:p-8">
                {submitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Message Received
                    </h3>
                    <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Your{' '}
                      <span className="font-semibold text-sky-700">{formData.service}</span> inquiry has been prepared for ADI. You can also reach out directly at{' '}
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-sky-600 underline hover:text-sky-700"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          service: 'Graphic Design',
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="text-xs font-semibold text-slate-700 block"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/40 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="text-xs font-semibold text-slate-700 block"
                        >
                          Your Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/40 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-service"
                        className="text-xs font-semibold text-slate-700 block"
                      >
                        Skill / Project Area
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/40 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                      >
                        <option value="Graphic Design">
                          Graphic Design (Brand Visuals, Social Creatives, Thumbnails)
                        </option>
                        <option value="AI Prompt Engineering">
                          AI Prompt Engineering (Prompt Architecture & Visual Direction)
                        </option>
                        <option value="Video Editing">
                          Junior Video Editing (Short-Form Cuts & Captions)
                        </option>
                        <option value="Combined Creative Inquiry">
                          General Creative Collaboration
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="text-xs font-semibold text-slate-700 block"
                      >
                        Project Details *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe what you would like to create..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/40 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold transition-all shadow-[3px_3px_0px_#bae6fd] flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
