import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Switch,
  FormControlLabel,
  Box,
  Typography,
  Chip,
  alpha,
  Stack,
} from '@mui/material';
import type { Role } from '@/types';
import type { Permission } from '@/constants/permissions';
import { MODULE_ACCESS_LIST, ROLE_META } from '@/services/permissionService';

interface EditRoleAccessDialogProps {
  open: boolean;
  role: Role | null;
  permissions: Permission[];
  onClose: () => void;
  onSave: (role: Role, permissions: Permission[]) => void;
  saving?: boolean;
}

const EditRoleAccessDialog = ({
  open,
  role,
  permissions,
  onClose,
  onSave,
  saving = false,
}: EditRoleAccessDialogProps) => {
  const [draft, setDraft] = useState<Set<Permission>>(new Set());

  useEffect(() => {
    if (open && role) {
      setDraft(new Set(permissions));
    }
  }, [open, role, permissions]);

  if (!role) return null;

  const meta = ROLE_META[role];

  const toggle = (key: Permission) => {
    setDraft((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const handleSave = () => {
    onSave(role, [...draft]);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontFamily: '"Sora", sans-serif', pb: 1 }}>
        Edit access — {meta.label}
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.65 }}>
          Turn areas <strong>on</strong> or <strong>off</strong> for everyone with the{' '}
          <strong>{meta.label}</strong> role. Changes apply immediately.
        </Typography>

        <Stack spacing={1}>
          {MODULE_ACCESS_LIST.map((module) => (
            <Box
              key={module.key}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                p: 1.5,
                borderRadius: 2,
                border: 1,
                borderColor: draft.has(module.key) ? alpha(meta.color, 0.35) : 'divider',
                bgcolor: draft.has(module.key) ? alpha(meta.color, 0.06) : 'transparent',
                transition: 'border-color 0.2s ease, background-color 0.2s ease',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {module.label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {module.summary}
                </Typography>
              </Box>
              <FormControlLabel
                control={
                  <Switch
                    checked={draft.has(module.key)}
                    onChange={() => toggle(module.key)}
                    color="primary"
                  />
                }
                label=""
                sx={{ m: 0 }}
              />
            </Box>
          ))}
        </Stack>

        <Box sx={{ mt: 2.5, p: 1.5, borderRadius: 2, bgcolor: (t) => alpha(t.palette.info.main, 0.08) }}>
          <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Tip: Most teams give <Chip label="User" size="small" sx={{ mx: 0.5, height: 20 }} /> access to
            Dashboard, Applications & Credentials. Add User Management only for{' '}
            <Chip label="Admin" size="small" sx={{ mx: 0.5, height: 20 }} />.
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave} disabled={saving || draft.size === 0}>
          Save access
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditRoleAccessDialog;
