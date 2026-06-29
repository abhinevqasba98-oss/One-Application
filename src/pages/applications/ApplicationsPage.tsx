import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  Switch,
  TextField,
  Chip,
  Stack,
  ToggleButtonGroup,
  ToggleButton,
  Typography,
  Checkbox,
  Paper,
  alpha,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import PageHeader from '@/components/common/PageHeader';
import SearchBar from '@/components/common/SearchBar';
import CategoryChips from '@/components/common/CategoryChips';
import ViewToggle, { type ViewMode } from '@/components/common/ViewToggle';
import ApplicationCard from '@/components/cards/ApplicationCard';
import EmptyState from '@/components/common/EmptyState';
import ConfirmDialog from '@/components/modals/ConfirmDialog';
import CategoryField from '@/components/forms/CategoryField';
import {
  useGetApplicationsQuery,
  useCreateApplicationMutation,
  useUpdateApplicationMutation,
  useDeleteApplicationsMutation,
} from '@/store/api/apiSlice';
import { getApiErrorMessage } from '@/store/api/syncHandler';
import { usePermissions } from '@/hooks/usePermissions';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { showSnackbar } from '@/store/slices/uiSlice';
import { filterApplicationsByRole, getApplicationCategories, getCategoryFilterOptions } from '@/constants/mockData';
import { ROLE_OPTIONS, ROLES } from '@/constants/roles';
import { useFavorites } from '@/hooks/useFavorites';
import { useRecentApps } from '@/hooks/useRecentApps';
import type { Application, ApplicationFormData, Role } from '@/types';

const defaultForm: ApplicationFormData = {
  name: '',
  description: '',
  url: '',
  category: '',
  isActive: true,
  allowedRoles: ['USER'],
};

type FilterMode = 'all' | 'favorites';

type DeleteConfirmState =
  | { type: 'single'; app: Application }
  | { type: 'bulk'; ids: string[] }
  | null;

const toFormData = (app: Application): ApplicationFormData => ({
  name: app.name,
  description: app.description,
  url: app.url,
  category: app.category,
  isActive: app.isActive,
  allowedRoles: [...app.allowedRoles],
});

const ApplicationsPage = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { role } = usePermissions();
  const isSuperAdmin = role === 'SUPER_ADMIN';
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ApplicationFormData>(defaultForm);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<DeleteConfirmState>(null);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { addRecent } = useRecentApps();

  const isEditing = editingId !== null;

  const { data: applications = [] } = useGetApplicationsQuery();
  const [createApplication, { isLoading: isCreating }] = useCreateApplicationMutation();
  const [updateApplication, { isLoading: isUpdating }] = useUpdateApplicationMutation();
  const [deleteApplications, { isLoading: isDeleting }] = useDeleteApplicationsMutation();

  const isSaving = isCreating || isUpdating;

  const categoryOptions = useMemo(() => {
    const source = isSuperAdmin ? applications : filterApplicationsByRole(applications, user?.role ?? 'USER');
    return getApplicationCategories(source);
  }, [applications, isSuperAdmin, user?.role]);

  const filterCategories = useMemo(() => {
    const source = isSuperAdmin ? applications : filterApplicationsByRole(applications, user?.role ?? 'USER');
    return getCategoryFilterOptions(source);
  }, [applications, isSuperAdmin, user?.role]);

  const closeDialog = () => {
    setOpen(false);
    setEditingId(null);
    setForm(defaultForm);
  };

  const openAddDialog = () => {
    setEditingId(null);
    setForm(defaultForm);
    setOpen(true);
  };

  const openEditDialog = (app: Application) => {
    setEditingId(app.id);
    setForm(toFormData(app));
    setOpen(true);
  };

  const handleSubmit = () => {
    if (!form.category.trim()) {
      dispatch(showSnackbar({ message: 'Please enter a category', severity: 'error' }));
      return;
    }

    const save = () => {
      try {
        if (editingId) {
          updateApplication({ id: editingId, data: form })
            .unwrap()
            .then(() => {
              closeDialog();
              dispatch(showSnackbar({ message: 'Application updated', severity: 'success' }));
            })
            .catch((error) => {
              dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
            });
          return;
        }

        createApplication(form)
          .unwrap()
          .then(() => {
            closeDialog();
            dispatch(showSnackbar({ message: 'Application created', severity: 'success' }));
          })
          .catch((error) => {
            dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
          });
      } catch (error) {
        dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
      }
    };

    save();
  };

  const visibleApps = useMemo(() => {
    if (!user) return [];
    let apps = isSuperAdmin ? applications : filterApplicationsByRole(applications, user.role);
    if (search) {
      const q = search.toLowerCase();
      apps = apps.filter(
        (app) =>
          app.name.toLowerCase().includes(q) ||
          app.description.toLowerCase().includes(q) ||
          app.category.toLowerCase().includes(q),
      );
    }
    if (category !== 'All') {
      apps = apps.filter((app) => app.category === category);
    }
    if (filterMode === 'favorites') {
      apps = apps.filter((app) => favorites.includes(app.id));
    }
    return apps;
  }, [applications, user, isSuperAdmin, search, category, filterMode, favorites]);

  const visibleIds = useMemo(() => visibleApps.map((app) => app.id), [visibleApps]);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
  const someVisibleSelected = visibleIds.some((id) => selectedIds.includes(id));

  const toggleRole = (roleValue: Role) => {
    setForm((prev) => ({
      ...prev,
      allowedRoles: prev.allowedRoles.includes(roleValue)
        ? prev.allowedRoles.filter((r) => r !== roleValue)
        : [...prev.allowedRoles, roleValue],
    }));
  };

  const handleSelectChange = (id: string, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id),
    );
  };

  const handleSelectAllVisible = (checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => [...new Set([...prev, ...visibleIds])]);
    } else {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    }
  };

  const handleLaunch = (url: string, appId: string) => {
    addRecent(appId);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleConfirmDelete = () => {
    if (!deleteConfirm) return;

    try {
      const ids = deleteConfirm.type === 'single' ? [deleteConfirm.app.id] : deleteConfirm.ids;
      deleteApplications(ids)
        .unwrap()
        .then(() => {
          setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
          setDeleteConfirm(null);
          dispatch(
            showSnackbar({
              message: ids.length === 1 ? 'Application deleted' : `${ids.length} applications deleted`,
              severity: 'info',
            }),
          );
        })
        .catch((error) => {
          dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
        });
    } catch (error) {
      dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
    }
  };

  const adminCardProps = isSuperAdmin
    ? {
        selectable: true as const,
        onSelectChange: handleSelectChange,
        onEdit: openEditDialog,
        onDelete: (app: Application) => setDeleteConfirm({ type: 'single' as const, app }),
      }
    : {};

  return (
    <Box>
      <PageHeader
        title="Applications"
        subtitle={
          isSuperAdmin
            ? 'Manage application visibility and role assignments'
            : 'View and launch your assigned applications'
        }
        action={
          isSuperAdmin ? (
            <Button variant="contained" startIcon={<AddIcon />} onClick={openAddDialog}>
              Add Application
            </Button>
          ) : undefined
        }
      />

      <Paper
        variant="outlined"
        sx={{
          p: 2.5,
          mb: 3,
          borderRadius: 4,
          bgcolor: (t) => alpha(t.palette.background.paper, 0.8),
        }}
      >
        <Stack spacing={2.5}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <Box sx={{ flex: 1, minWidth: 240 }}>
              <SearchBar value={search} onChange={setSearch} placeholder="Search applications..." />
            </Box>
            <ToggleButtonGroup
              value={filterMode}
              exclusive
              size="small"
              onChange={(_, next) => next && setFilterMode(next)}
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="favorites">Favorites</ToggleButton>
            </ToggleButtonGroup>
            <ViewToggle value={viewMode} onChange={setViewMode} />
          </Box>
        <CategoryChips
          categories={filterCategories}
          selected={category}
          onChange={setCategory}
        />
        </Stack>
      </Paper>

      {isSuperAdmin && visibleApps.length > 0 && (
        <Paper
          variant="outlined"
          sx={{
            px: 2.5,
            py: 1.75,
            mb: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
            borderRadius: 3,
            bgcolor: (t) => alpha(t.palette.primary.main, t.palette.mode === 'light' ? 0.03 : 0.06),
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Checkbox
              size="small"
              checked={allVisibleSelected}
              indeterminate={someVisibleSelected && !allVisibleSelected}
              onChange={(e) => handleSelectAllVisible(e.target.checked)}
            />
            <Typography variant="body2" color="text.secondary">
              {selectedIds.length > 0
                ? `${selectedIds.length} selected`
                : 'Select applications for bulk actions'}
            </Typography>
          </Box>
          {selectedIds.length > 0 && (
            <Box sx={{ display: 'flex', gap: 1, ml: 'auto' }}>
              <Button size="small" onClick={() => setSelectedIds([])}>
                Clear selection
              </Button>
              <Button
                size="small"
                color="error"
                variant="contained"
                startIcon={<DeleteIcon />}
                onClick={() => setDeleteConfirm({ type: 'bulk', ids: selectedIds })}
              >
                Delete selected
              </Button>
            </Box>
          )}
        </Paper>
      )}

      {visibleApps.length === 0 ? (
        <EmptyState
          title={filterMode === 'favorites' ? 'No favorites yet' : 'No applications found'}
          description={
            filterMode === 'favorites'
              ? 'Star applications from the grid to pin them here for quick access.'
              : 'Try adjusting your search or category filter.'
          }
          actionLabel="Clear filters"
          onAction={() => {
            setSearch('');
            setCategory('All');
            setFilterMode('all');
          }}
        />
      ) : viewMode === 'list' ? (
        <Stack spacing={2}>
          {visibleApps.map((app, index) => (
            <ApplicationCard
              key={app.id}
              application={app}
              compact
              index={index}
              onLaunch={(url) => handleLaunch(url, app.id)}
              {...adminCardProps}
              selected={selectedIds.includes(app.id)}
            />
          ))}
        </Stack>
      ) : (
        <Grid container spacing={2.5}>
          {visibleApps.map((app, index) => (
            <Grid key={app.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ApplicationCard
                application={app}
                index={index}
                isFavorite={isFavorite(app.id)}
                onToggleFavorite={toggleFavorite}
                onLaunch={(url) => handleLaunch(url, app.id)}
                {...adminCardProps}
                selected={selectedIds.includes(app.id)}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={open} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontFamily: '"Sora", sans-serif' }}>
          {isEditing ? 'Edit Application' : 'Add Application'}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            margin="normal"
            label="App Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Description"
            multiline
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Launch URL"
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
          />
          <CategoryField
            value={form.category}
            options={categoryOptions}
            onChange={(category) => setForm({ ...form, category })}
          />
          <FormControlLabel
            control={
              <Switch
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
            }
            label="Active"
          />
          <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {ROLE_OPTIONS.map((roleValue) => (
              <Chip
                key={roleValue}
                label={ROLES[roleValue]}
                color={form.allowedRoles.includes(roleValue) ? 'primary' : 'default'}
                onClick={() => toggleRole(roleValue)}
              />
            ))}
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={closeDialog} disabled={isSaving}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSubmit} disabled={isSaving}>
            {isSaving ? 'Saving...' : isEditing ? 'Save changes' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!deleteConfirm}
        title={
          deleteConfirm?.type === 'bulk'
            ? `Delete ${deleteConfirm.ids.length} applications?`
            : `Delete "${deleteConfirm?.type === 'single' ? deleteConfirm.app.name : ''}"?`
        }
        description={
          deleteConfirm?.type === 'bulk'
            ? 'The selected applications will be permanently removed. This cannot be undone.'
            : 'This application will be permanently removed. This cannot be undone.'
        }
        onCancel={() => setDeleteConfirm(null)}
        onConfirm={handleConfirmDelete}
        loading={isDeleting}
      />
    </Box>
  );
};

export default ApplicationsPage;
