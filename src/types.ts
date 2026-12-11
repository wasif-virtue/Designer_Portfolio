export type RoleCategory = 'graphic' | 'ai' | 'video';

export interface Project {
  id: string;
  title: string;
  category: RoleCategory;
  subCategory: string;
  description: string;
  fullDescription?: string;
  imageUrl?: string;
  additionalImages?: string[];
  tags: string[];
  tools: string[];
  featured?: boolean;
  isPlaceholder?: boolean;
  placeholderLabel?: string;
  duration?: string;
  promptRecipe?: {
    promptText: string;
    parameters?: string;
    workflowSteps?: string[];
  };
}

export interface CoreDiscipline {
  id: RoleCategory;
  number: string;
  roleLabel: string;
  title: string;
  route: string;
  description: string;
  focusAreas: string[];
  iconName: 'Palette' | 'Sparkles' | 'Video';
}

export interface CreativeStrength {
  title: string;
  desc: string;
  icon: 'Palette' | 'Sparkles' | 'Video' | 'Compass' | 'Layers' | 'Zap';
}

export interface ToolGroup {
  category: string;
  summary: string;
  items: string[];
}

export interface AIPromptWorkflow {
  id: string;
  title: string;
  concept: string;
  promptExample: string;
  technique: string;
  outcomeNote: string;
}
