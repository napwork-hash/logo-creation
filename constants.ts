
export const PRESET_COLORS = [
  { name: 'Deep Purple', hex: '#562580' },
  { name: 'Midnight Navy', hex: '#1E293B' },
  { name: 'Forest Green', hex: '#166534' },
  { name: 'Crimson Red', hex: '#991B1B' },
  { name: 'Teal Dream', hex: '#0D9488' },
  { name: 'Royal Blue', hex: '#1E40AF' },
  { name: 'Burnt Orange', hex: '#C2410C' },
  { name: 'Slate Gray', hex: '#475569' },
];

export const SUGGESTED_SUBJECTS = [
  'Nutrition Strategy',
  'Fitness Tracking',
  'Code Development',
  'Global Logistics',
  'Cloud Architecture',
  'Mindfulness Meditation',
  'Eco Sustainability',
  'Scientific Research',
];

export const ICON_STYLE_PROMPT_TEMPLATE = (subject: string, colorName: string, hex: string) => 
  `Minimalist flat vector icon, circular badge background in solid ${colorName} (${hex}), centered white silhouette pictogram of a ${subject} icon, simple geometric shapes, high contrast, no outlines, no gradients, no shadows, clean SVG/brand icon style, 1:1 aspect ratio, transparent background outside the circle, no text`;
