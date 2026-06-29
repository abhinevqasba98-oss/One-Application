import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '@/components/common/PageHeader';
import SearchBar from '@/components/common/SearchBar';
import EmptyState from '@/components/common/EmptyState';
import CredentialCard from '@/components/cards/CredentialCard';
import ConfirmDialog from '@/components/modals/ConfirmDialog';
import {
  useGetCredentialsQuery,
  useCreateCredentialMutation,
  useDeleteCredentialMutation,
} from '@/store/api/apiSlice';
import { getApiErrorMessage } from '@/store/api/syncHandler';
import { copyToClipboard } from '@/utils/helpers';
import { useAppDispatch } from '@/store/hooks';
import { showSnackbar } from '@/store/slices/uiSlice';
import type { CredentialFormData } from '@/types';

const defaultForm: CredentialFormData = {
  applicationName: '',
  username: '',
  password: '',
  notes: '',
  url: '',
  tags: [],
};

const CredentialStorePage = () => {
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState<CredentialFormData>(defaultForm);

  const { data: credentials = [] } = useGetCredentialsQuery();
  const [createCredential, { isLoading: isCreating }] = useCreateCredentialMutation();
  const [deleteCredential, { isLoading: isDeleting }] = useDeleteCredentialMutation();

  const filtered = useMemo(() => {
    if (!search) return credentials;
    const q = search.toLowerCase();
    return credentials.filter(
      (item) =>
        item.applicationName.toLowerCase().includes(q) ||
        item.username.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
  }, [credentials, search]);

  const handleCopy = (password: string) => {
    try {
      copyToClipboard(password);
      dispatch(showSnackbar({ message: 'Password copied', severity: 'success' }));
    } catch {
      dispatch(showSnackbar({ message: 'Failed to copy password', severity: 'error' }));
    }
  };

  const handleSave = () => {
    try {
      createCredential(form)
        .unwrap()
        .then(() => {
          setOpen(false);
          setForm(defaultForm);
          dispatch(showSnackbar({ message: 'Credential saved', severity: 'success' }));
        })
        .catch((error) => {
          dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
        });
    } catch (error) {
      dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
    }
  };

  const handleDelete = () => {
    if (!deleteId) return;

    try {
      deleteCredential(deleteId)
        .unwrap()
        .then(() => {
          setDeleteId(null);
          dispatch(showSnackbar({ message: 'Credential deleted', severity: 'info' }));
        })
        .catch((error) => {
          dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
        });
    } catch (error) {
      dispatch(showSnackbar({ message: getApiErrorMessage(error), severity: 'error' }));
    }
  };

  return (
    <Box>
      <PageHeader
        title="Credential Store"
        subtitle="Secure vault for application credentials"
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Credential Store' },
        ]}
        action={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
            Add Credential
          </Button>
        }
      />

      <Box sx={{ mb: 3.5 }}>
        <SearchBar value={search} onChange={setSearch} placeholder="Search credentials..." />
      </Box>

      {filtered.length === 0 ? (
        <EmptyState
          title="No credentials found"
          description={search ? 'Try a different search term.' : 'Add your first credential to get started.'}
          actionLabel={search ? 'Clear search' : undefined}
          onAction={search ? () => setSearch('') : undefined}
        />
      ) : (
        <Grid container spacing={2.5}>
          {filtered.map((item) => (
            <Grid key={item.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <CredentialCard
                credential={item}
                passwordVisible={!!visiblePasswords[item.id]}
                onTogglePassword={() =>
                  setVisiblePasswords((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                onCopy={handleCopy}
                onDelete={() => setDeleteId(item.id)}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontFamily: '"Sora", sans-serif' }}>Add Credential</DialogTitle>
        <DialogContent>
          {(['applicationName', 'username', 'password', 'url', 'notes'] as const).map((field) => (
            <TextField
              key={field}
              fullWidth
              margin="normal"
              label={field === 'applicationName' ? 'Application Name' : field.charAt(0).toUpperCase() + field.slice(1)}
              type={field === 'password' ? 'password' : 'text'}
              value={form[field] ?? ''}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            />
          ))}
          <TextField
            fullWidth
            margin="normal"
            label="Tags (comma separated)"
            value={form.tags.join(', ')}
            onChange={(e) =>
              setForm({
                ...form,
                tags: e.target.value.split(',').map((tag) => tag.trim()).filter(Boolean),
              })
            }
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={isCreating}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete credential"
        description="Are you sure you want to delete this credential?"
        onCancel={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={isDeleting}
      />
    </Box>
  );
};

export default CredentialStorePage;
