import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import GridViewIcon from '@mui/icons-material/GridView';
import ViewListIcon from '@mui/icons-material/ViewList';

export type ViewMode = 'grid' | 'list';

interface ViewToggleProps {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}

const ViewToggle = ({ value, onChange }: ViewToggleProps) => (
  <ToggleButtonGroup
    value={value}
    exclusive
    size="small"
    onChange={(_, next) => next && onChange(next)}
    aria-label="view mode"
  >
    <ToggleButton value="grid" aria-label="grid view">
      <GridViewIcon fontSize="small" />
    </ToggleButton>
    <ToggleButton value="list" aria-label="list view">
      <ViewListIcon fontSize="small" />
    </ToggleButton>
  </ToggleButtonGroup>
);

export default ViewToggle;
