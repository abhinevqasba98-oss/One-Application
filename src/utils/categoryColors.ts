export const CATEGORY_COLORS: Record<string, string> = {
  Sales: '#4f46e5',
  Operations: '#0284c7',
  HR: '#be185d',
  Finance: '#047857',
  Support: '#b45309',
  CMS: '#4338ca',
  'Internal Tools': '#475569',
};

/** Brighter fills for muted categories in dark mode (selected chips, accents). */
const DARK_CATEGORY_FILLS: Record<string, string> = {
  'Internal Tools': '#64748b',
};

const hashCategoryColor = (category: string): string => {
  let hash = 0;
  for (let i = 0; i < category.length; i += 1) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 52%, 42%)`;
};

export const getCategoryColor = (category: string) =>
  CATEGORY_COLORS[category] ?? hashCategoryColor(category);

/** Chip / label text — muted categories use white in dark mode for readability. */
export const getCategoryLabelColor = (category: string, mode: 'light' | 'dark') => {
  if (mode === 'dark' && category === 'Internal Tools') {
    return '#f8fafc';
  }
  return getCategoryColor(category);
};

/** Selected chip background — slightly lifted in dark mode for low-contrast categories. */
export const getCategoryChipFill = (category: string, mode: 'light' | 'dark') => {
  if (mode === 'dark' && DARK_CATEGORY_FILLS[category]) {
    return DARK_CATEGORY_FILLS[category];
  }
  return getCategoryColor(category);
};

export const getCategoryGradient = (category: string) => {
  const color = getCategoryColor(category);
  return `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`;
};
