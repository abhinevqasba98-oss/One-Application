import { Autocomplete, TextField } from '@mui/material';

interface CategoryFieldProps {
  value: string;
  options: string[];
  onChange: (category: string) => void;
  disabled?: boolean;
}

const CategoryField = ({ value, options, onChange, disabled }: CategoryFieldProps) => (
  <Autocomplete
    freeSolo
    disabled={disabled}
    options={options}
    value={value}
    onChange={(_, newValue) => onChange((newValue ?? '').trim())}
    onInputChange={(_, newValue) => onChange(newValue.trim())}
    renderInput={(params) => (
      <TextField
        {...params}
        fullWidth
        margin="normal"
        label="Category"
        placeholder="e.g. Marketing, DevOps, Legal…"
        helperText="Pick an existing category or type a new one"
      />
    )}
  />
);

export default CategoryField;
