import {
  Project,
  CoreDiscipline,
  CreativeStrength,
  ToolGroup,
  AIPromptWorkflow,
} from '../types';

import adiCharacterImg from '../assets/images/adi_anime_character_1794749793649.jpg';
import graphicBrandingImg from '../assets/images/graphic_branding_1786633955225.jpg';
import neonpulseCarouselImg from '../assets/images/neonpulse_carousel_cover_1786708843146.jpg';
import aiPromptArtImg from '../assets/images/ai_prompt_art_1786633969994.jpg';
import videoEditingImg from '../assets/images/video_editing_thumb_1786633985206.jpg';

export { adiCharacterImg };

export const PERSONAL_INFO = {
  brand: 'ADI',
  tagline: 'Graphic Design, AI Prompting & Motion Craft',
  heroHeadline: 'Shaping clear visuals, structured AI prompts, and expressive motion.',
  bioShort:
    'I am ADI — a Graphic Designer first, specialized in AI Prompt Engineering, and growing as a Junior Video Editor. I focus on clean visual storytelling, thoughtful composition, and purposeful creative work.',
  aboutIntro:
    'My primary craft is Graphic Design — building bold social visuals, clean brand graphics, and expressive layouts that communicate at a glance.',
  aboutSecondary:
    'Alongside graphic work, I specialize in AI Prompt Engineering, writing structured prompt systems that guide generative tools toward consistent art direction, visual concepts, and creative assets. I also bring Junior Video Editing skills for clean short-form cuts, rhythmic pacing, and visual captions.',
  email: 'adihere142654@gmail.com',
  location: 'Remote',
  availability: 'Open to creative collaborations & beginner-friendly freelance projects',
  closingStatement: 'Crafted in Sky Blue & White — ADI Creative Studio.',
};

export const CORE_DISCIPLINES: CoreDiscipline[] = [
  {
    id: 'graphic',
    number: '01',
    roleLabel: 'Primary Skill',
    title: 'Graphic Designer',
    route: '/graphic-design',
    description:
      'Visual identity pieces, social media carousels, thumbnails, and clean digital layouts built around strong hierarchy and color balance.',
    focusAreas: ['Brand Visuals', 'Social Carousels', 'Thumbnails & Posters', 'Composition'],
    iconName: 'Palette',
  },
  {
    id: 'ai',
    number: '02',
    roleLabel: 'Specialization',
    title: 'AI Prompt Engineer',
    route: '/ai-prompt-engineering',
    description:
      'Structured prompt architecture and iterative direction to guide generative AI models toward cohesive art styles, concepts, and digital visuals.',
    focusAreas: ['Prompt Architecture', 'Style Consistency', 'Visual Direction', 'Iterative Polish'],
    iconName: 'Sparkles',
  },
  {
    id: 'video',
    number: '03',
    roleLabel: 'Supporting Skill',
    title: 'Junior Video Editor',
    route: '/video-editing',
    description:
      'Clean short-form cuts, rhythmic pacing, animated captions, and crisp visual storytelling tailored for modern social clips.',
    focusAreas: ['Short-Form Cuts', 'Kinetic Captions', 'Pacing & Rhythm', 'Basic Sound Sync'],
    iconName: 'Video',
  },
];

export const CREATIVE_STRENGTHS: CreativeStrength[] = [
  {
    title: 'Visual Hierarchy',
    desc: 'Organizing typography, framing, and focal points so every graphic communicates effortlessly.',
    icon: 'Layers',
  },
  {
    title: 'Structured Prompting',
    desc: 'Writing clear, repeatable prompt frameworks instead of relying on guesswork.',
    icon: 'Sparkles',
  },
  {
    title: 'Clean Cel-Inspired Aesthetic',
    desc: 'Blending crisp lines, open white space, and balanced sky-blue accents for modern clarity.',
    icon: 'Palette',
  },
  {
    title: 'Rhythmic Short-Form Pacing',
    desc: 'Trimming footage cleanly and syncing captions with audio flow for engaging clips.',
    icon: 'Video',
  },
  {
    title: 'Intentional Direction',
    desc: 'Approaching every asset with a defined mood, target viewer, and cohesive visual goal.',
    icon: 'Compass',
  },
  {
    title: 'Continuous Growth',
    desc: 'Refining craft across graphic layout, AI workflows, and video editing one project at a time.',
    icon: 'Zap',
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: 'Graphic Design',
    summary: 'Layout, branding graphics, social assets, and composition.',
    items: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Figma'],
  },
  {
    category: 'AI Prompt Engineering',
    summary: 'Structured instructions, style tokens, and visual iteration.',
    items: ['Gemini', 'Midjourney', 'ChatGPT', 'Prompt Frameworks'],
  },
  {
    category: 'Video Editing',
    summary: 'Short-form assembly, motion captions, and pacing.',
    items: ['CapCut', 'Alight Motion', 'Canva Video'],
  },
];

export const PROJECTS: Project[] = [
  // GRAPHIC DESIGN (Existing local assets + clearly marked placeholders)
  {
    id: 'gd-aura-branding',
    title: 'Aura Brand Identity & Social Visuals',
    category: 'graphic',
    subCategory: 'Branding',
    description:
      'Cohesive visual identity kit exploring bold typography, emblem geometry, and structured social announcement layouts.',
    fullDescription:
      'An existing graphic design showcase featuring custom brand visual direction, geometric emblem composition, and coordinated social media layout templates.',
    imageUrl: graphicBrandingImg,
    tags: ['Brand Visuals', 'Typography', 'Social Graphics'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'gd-neonpulse-carousel',
    title: 'NeonPulse Carousel Visual Series',
    category: 'graphic',
    subCategory: 'Social Media',
    description:
      'Multi-slide social carousel concept structured for clear visual pacing, readable card hierarchy, and crisp iconography.',
    fullDescription:
      'An existing multi-slide carousel design focused on clear scannable typography, balanced visual contrast, and consistent slide-to-slide framing.',
    imageUrl: neonpulseCarouselImg,
    tags: ['Carousel', 'Social Media', 'Layout'],
    tools: ['Figma', 'Adobe Illustrator'],
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'gd-placeholder-thumbnail',
    title: 'Thumbnail Series — Showcase Slot',
    category: 'graphic',
    subCategory: 'Thumbnails',
    description:
      'Reserved placeholder slot for upcoming creator thumbnail compositions and expressive typographic focal studies.',
    fullDescription:
      'This slot is an intentional placeholder for future thumbnail design additions. No fabricated client work or stock photography is displayed here.',
    tags: ['Placeholder', 'Thumbnails', 'Composition'],
    tools: ['Adobe Photoshop', 'Canva'],
    featured: false,
    isPlaceholder: true,
    placeholderLabel: 'Graphic Design Placeholder · Thumbnails',
  },
  {
    id: 'gd-placeholder-poster',
    title: 'Event Banner & Poster — Showcase Slot',
    category: 'graphic',
    subCategory: 'Banners',
    description:
      'Reserved placeholder slot for anime-inspired editorial posters and wide-format digital event banners.',
    fullDescription:
      'This slot is an intentional placeholder for upcoming banner and poster artwork in ADI’s graphic design archive.',
    tags: ['Placeholder', 'Poster Design', 'Editorial'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    featured: false,
    isPlaceholder: true,
    placeholderLabel: 'Graphic Design Placeholder · Banners',
  },

  // AI PROMPT ENGINEERING (Existing local asset + clearly marked placeholder)
  {
    id: 'ai-aetheria-direction',
    title: 'Aetheria — Visual Art Direction & Prompt System',
    category: 'ai',
    subCategory: 'Prompt Architecture',
    description:
      'Structured prompt engineering framework using camera framing, lighting cues, and material tokens for consistent concept visuals.',
    fullDescription:
      'An existing AI prompt engineering study demonstrating how layered token structure, aspect ratios, and lighting constraints produce deliberate, repeatable artwork.',
    imageUrl: aiPromptArtImg,
    tags: ['Prompt Engineering', 'Art Direction', 'Token Matrix'],
    tools: ['Midjourney', 'Prompt Frameworks', 'Gemini'],
    featured: true,
    isPlaceholder: false,
    promptRecipe: {
      promptText:
        'A futuristic holographic crystal node floating in atmospheric void, crisp refractive glass, studio rim lighting, architectural composition --ar 16:9 --v 6.0 --style raw --stylize 250',
      parameters: 'Aspect Ratio: 16:9 · Style Raw · Stylize: 250',
      workflowSteps: [
        'Define subject silhouette and primary material cues',
        'Lock lighting direction and camera lens perspective',
        'Apply aspect ratio and stylization parameter constraints',
        'Iterate and refine phrasing to eliminate visual artifacts',
      ],
    },
  },
  {
    id: 'ai-placeholder-pipeline',
    title: 'Creative Concept Prompt Study — Showcase Slot',
    category: 'ai',
    subCategory: 'Prompt Workflows',
    description:
      'Reserved placeholder slot for upcoming multi-turn prompt pipelines and style-consistent character sheet experiments.',
    fullDescription:
      'This slot is an intentional placeholder for future AI prompt engineering studies and documented prompt templates.',
    tags: ['Placeholder', 'Prompt Workflow', 'Iteration'],
    tools: ['Gemini', 'ChatGPT', 'Midjourney'],
    featured: false,
    isPlaceholder: true,
    placeholderLabel: 'AI Prompt Engineering Placeholder · Study',
    promptRecipe: {
      promptText:
        'Role: Creative Art Director. Objective: Produce 3 cohesive visual mood descriptions using a Sky Blue and Pure White cel-shaded anime studio palette with balanced composition...',
      parameters: 'Structured multi-turn prompt template',
      workflowSteps: [
        'Clarify visual goal and color constraints',
        'Specify style cues and framing boundaries',
        'Review outputs and tighten prompt structure',
      ],
    },
  },

  // JUNIOR VIDEO EDITING (Existing local asset + clearly marked placeholder)
  {
    id: 've-tech-reel',
    title: 'Dynamic Tech Reel — Short-Form Cut',
    category: 'video',
    subCategory: 'Short Form',
    description:
      'Fast-paced short-form edit combining rhythmic cuts, kinetic captions, and basic audio-synced transitions.',
    fullDescription:
      'An existing video editing thumbnail and short-form cut study focusing on clean scene timing, readable on-screen typography, and energetic pacing.',
    imageUrl: videoEditingImg,
    tags: ['Short Form', 'Pacing', 'Kinetic Captions'],
    tools: ['CapCut', 'Alight Motion'],
    featured: true,
    isPlaceholder: false,
    duration: '0:58',
  },
  {
    id: 've-placeholder-reel',
    title: 'Junior Motion & Story Edit — Showcase Slot',
    category: 'video',
    subCategory: 'Motion & Pacing',
    description:
      'Reserved placeholder slot for upcoming junior video editing cuts, caption animations, and social reel experiments.',
    fullDescription:
      'This slot is an intentional placeholder for future video editing samples as new short-form edits are completed.',
    tags: ['Placeholder', 'Video Editing', 'Captions'],
    tools: ['CapCut', 'Canva Video'],
    featured: false,
    isPlaceholder: true,
    placeholderLabel: 'Video Editing Placeholder · Reel Slot',
    duration: 'TBD',
  },
];

export const AI_WORKFLOW_EXAMPLES: AIPromptWorkflow[] = [
  {
    id: 'wf-visual-tokens',
    title: 'Visual Style & Framing Lock',
    concept:
      'Structuring subject, lighting, camera angle, and palette constraints so generative imagery stays cohesive across assets.',
    promptExample:
      'Subject: Minimalist studio desk with digital stylus · Palette: Sky blue and pure white · Style: Clean cel-shaded anime background art · Lighting: Soft morning daylight --ar 16:9',
    technique: 'Layered token ordering + explicit lighting & palette boundaries',
    outcomeNote: 'Reduces random visual noise and keeps style consistent.',
  },
  {
    id: 'wf-concept-direction',
    title: 'Multi-Stage Creative Brief Direction',
    concept:
      'Guiding language models step-by-step from raw creative brief to structured layouts, copy drafts, and visual asset directions.',
    promptExample:
      'Analyze the creative brief, define 3 visual mood pillars in Sky Blue and White, outline section hierarchy, and refine tone to sound natural and clear.',
    technique: 'Constraint-first prompting + iterative critique pass',
    outcomeNote: 'Turns rough ideas into clear, actionable creative direction.',
  },
];
