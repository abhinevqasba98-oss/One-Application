import { Chip, Stack, alpha, useTheme } from '@mui/material';
import { getCategoryChipFill, getCategoryColor, getCategoryLabelColor } from '@/utils/categoryColors';

interface CategoryChipsProps {
  categories: string[];
  selected: string;
  onChange: (category: string) => void;
  showAll?: boolean;
}

const CategoryChips = ({
  categories,
  selected,
  onChange,
  showAll = true,
}: CategoryChipsProps) => {
  const theme = useTheme();
  const mode = theme.palette.mode;

  return (
    <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75 }}>
      {showAll && (
        <Chip
          label="All"
          size="small"
          clickable
          onClick={() => onChange('All')}
          variant={selected === 'All' ? 'filled' : 'outlined'}
          color={selected === 'All' ? 'primary' : 'default'}
          sx={{
            fontWeight: 600,
            ...(selected !== 'All' && {
              borderWidth: 1.5,
              ...(mode === 'dark' && {
                color: 'text.primary',
                borderColor: 'divider',
              }),
              '&:hover': { bgcolor: (t) => alpha(t.palette.primary.main, 0.06) },
            }),
          }}
        />
      )}
      {categories.map((category) => {
        const catColor = getCategoryColor(category);
        const labelColor = getCategoryLabelColor(category, mode);
        const chipFill = getCategoryChipFill(category, mode);
        const isSelected = selected === category;

        return (
          <Chip
            key={category}
            label={category}
            size="small"
            clickable
            onClick={() => onChange(category)}
            variant={isSelected ? 'filled' : 'outlined'}
            sx={{
              fontWeight: 600,
              ...(isSelected
                ? {
                    bgcolor: chipFill,
                    color: '#fff',
                    '&:hover': { bgcolor: chipFill, opacity: 0.92 },
                  }
                : {
                    borderColor: mode === 'dark' ? alpha(labelColor, 0.45) : alpha(catColor, 0.35),
                    color: labelColor,
                    borderWidth: 1.5,
                    '&:hover': {
                      bgcolor: alpha(mode === 'dark' ? labelColor : catColor, mode === 'dark' ? 0.08 : 0.08),
                    },
                  }),
            }}
          />
        );
      })}
    </Stack>
  );
};

export default CategoryChips;
