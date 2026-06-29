import type { CSSProperties } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
  Checkbox,
  alpha,
  useTheme,
} from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Application } from '@/types';
import { getCategoryColor, getCategoryLabelColor } from '@/utils/categoryColors';
import { cardHoverShadow } from '@/theme';

interface ApplicationCardProps {
  application: Application;
  onLaunch: (url: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  onEdit?: (application: Application) => void;
  onDelete?: (application: Application) => void;
  selectable?: boolean;
  selected?: boolean;
  onSelectChange?: (id: string, selected: boolean) => void;
  compact?: boolean;
  index?: number;
}

const getDomain = (url: string) => {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
};

const enterDelay = (index: number): CSSProperties => ({
  ['--enter-delay' as string]: `${Math.min(index, 10) * 35}ms`,
});

const ApplicationCard = ({
  application,
  onLaunch,
  isFavorite = false,
  onToggleFavorite,
  onEdit,
  onDelete,
  selectable = false,
  selected = false,
  onSelectChange,
  compact = false,
  index = 0,
}: ApplicationCardProps) => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const mode = theme.palette.mode;
  const categoryColor = getCategoryColor(application.category);
  const categoryLabelColor = getCategoryLabelColor(application.category, mode);
  const domain = getDomain(application.url);

  const handleLaunch = () => onLaunch(application.url);

  const hoverSx = {
    borderColor: alpha(categoryColor, isLight ? 0.32 : 0.4),
    boxShadow: cardHoverShadow(isLight),
    '& .app-launch-btn': {
      bgcolor: alpha(categoryColor, isLight ? 0.07 : 0.12),
      borderColor: alpha(categoryColor, 0.3),
    },
  };

  const cardSx = {
    height: compact ? undefined : '100%',
    display: 'flex',
    flexDirection: compact ? 'row' : 'column',
    alignItems: compact ? 'center' : undefined,
    gap: compact ? 1.5 : undefined,
    p: compact ? 1.5 : undefined,
    pl: compact ? 0 : undefined,
    cursor: selectable ? 'default' : 'pointer',
    overflow: 'hidden',
    position: 'relative' as const,
    borderColor: selected ? 'primary.main' : 'divider',
    bgcolor: selected ? alpha(theme.palette.primary.main, 0.04) : 'background.paper',
    '&:hover': selectable ? undefined : hoverSx,
  };

  if (compact) {
    return (
      <Card
        className="premium-card premium-enter"
        style={enterDelay(index)}
        onClick={() => !selectable && handleLaunch()}
        sx={cardSx}
      >
        <Box
          sx={{
            width: 3,
            alignSelf: 'stretch',
            flexShrink: 0,
            bgcolor: categoryColor,
          }}
        />
        {selectable && onSelectChange && (
          <Checkbox
            size="small"
            checked={selected}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onSelectChange(application.id, e.target.checked)}
            sx={{ ml: 0.5 }}
          />
        )}
        <Avatar
          className="app-avatar"
          sx={{
            width: 40,
            height: 40,
            bgcolor: alpha(categoryColor, isLight ? 0.1 : 0.2),
            color: categoryColor,
            fontWeight: 700,
            fontSize: '0.95rem',
            border: `1px solid ${alpha(categoryColor, 0.2)}`,
          }}
        >
          {application.name.charAt(0)}
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }} noWrap>
            {application.name}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {domain}
          </Typography>
        </Box>
        <Chip
          label={application.category}
          size="small"
          sx={{
            height: 22,
            fontSize: '0.65rem',
            fontWeight: 600,
            bgcolor: alpha(categoryColor, isLight ? 0.08 : 0.22),
            color: categoryLabelColor,
            display: { xs: 'none', sm: 'flex' },
          }}
        />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
          {onEdit && (
            <Tooltip title="Edit">
              <IconButton size="small" onClick={(e) => { e.stopPropagation(); onEdit(application); }}>
                <EditIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
          {onDelete && (
            <Tooltip title="Delete">
              <IconButton
                size="small"
                onClick={(e) => { e.stopPropagation(); onDelete(application); }}
                sx={{ color: 'error.main' }}
              >
                <DeleteIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
          {!selectable && (
            <ArrowForwardIcon className="app-launch-arrow" sx={{ fontSize: 18, color: categoryColor, mr: 0.5 }} />
          )}
        </Box>
      </Card>
    );
  }

  return (
    <Card className="premium-card premium-enter" style={enterDelay(index)} sx={{ ...cardSx, flexDirection: 'column', p: 0 }}>
      <Box className="app-card-accent" sx={{ width: '100%', height: 4, flexShrink: 0, bgcolor: categoryColor }} />

      <Box
        className="app-card-glow"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 100,
          pointerEvents: 'none',
          background: `radial-gradient(ellipse 80% 70% at 20% 0%, ${alpha(categoryColor, isLight ? 0.1 : 0.16)}, transparent 70%)`,
        }}
      />

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {selectable && onSelectChange && (
              <Checkbox
                size="small"
                checked={selected}
                onChange={(e) => onSelectChange(application.id, e.target.checked)}
                sx={{ p: 0 }}
              />
            )}
            <Avatar
              className="app-avatar"
              sx={{
                width: 48,
                height: 48,
                bgcolor: alpha(categoryColor, isLight ? 0.1 : 0.18),
                color: categoryColor,
                fontWeight: 700,
                fontSize: '1.1rem',
                border: `1px solid ${alpha(categoryColor, 0.2)}`,
              }}
            >
              {application.name.charAt(0)}
            </Avatar>
            <Box>
              <Chip
                label={application.category}
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  bgcolor: alpha(categoryColor, isLight ? 0.08 : 0.22),
                  color: categoryLabelColor,
                  mb: 0.75,
                }}
              />
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, lineHeight: 1.25, fontFamily: '"Sora", sans-serif', color: 'text.primary' }}
              >
                {application.name}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
            {onToggleFavorite && (
              <Tooltip title={isFavorite ? 'Remove favorite' : 'Add to favorites'}>
                <IconButton
                  size="small"
                  onClick={() => onToggleFavorite(application.id)}
                  sx={{
                    color: isFavorite ? 'warning.main' : 'text.secondary',
                    transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
                    '&:active': { transform: 'scale(1.15)' },
                  }}
                >
                  {isFavorite ? <StarIcon sx={{ fontSize: 18 }} /> : <StarBorderIcon sx={{ fontSize: 18 }} />}
                </IconButton>
              </Tooltip>
            )}
            {onEdit && (
              <Tooltip title="Edit">
                <IconButton size="small" onClick={() => onEdit(application)}>
                  <EditIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
            )}
            {onDelete && (
              <Tooltip title="Delete">
                <IconButton size="small" onClick={() => onDelete(application)} sx={{ color: 'error.main' }}>
                  <DeleteIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            flexGrow: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.65,
            mb: 2,
            minHeight: '3.25em',
          }}
        >
          {application.description}
        </Typography>

        <Box
          className="app-launch-btn"
          onClick={handleLaunch}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
            px: 1.75,
            py: 1.25,
            borderRadius: 2.5,
            cursor: 'pointer',
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: isLight ? '#f8fafc' : alpha('#fff', 0.04),
            userSelect: 'none',
          }}
        >
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem', fontWeight: 500 }}>
            {domain}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: categoryColor, fontWeight: 600, fontSize: '0.8rem' }}>
            Launch
            <LaunchIcon className="app-launch-arrow" sx={{ fontSize: 16 }} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ApplicationCard;
