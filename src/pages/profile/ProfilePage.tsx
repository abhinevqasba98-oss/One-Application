import type { CSSProperties } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Avatar,
  Chip,
  alpha,
  useTheme,
  Stack,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import WorkIcon from '@mui/icons-material/Work';
import SecurityIcon from '@mui/icons-material/Security';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BadgeIcon from '@mui/icons-material/Badge';
import SaveIcon from '@mui/icons-material/Save';
import FormTextField from '@/components/forms/FormTextField';
import PageHeader from '@/components/common/PageHeader';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateUser } from '@/store/slices/authSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import { getFullName } from '@/utils/permissions';
import { formatDate } from '@/utils/helpers';
import { ROLES } from '@/constants/roles';

const profileSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Enter a valid email'),
  mobile: z.string().optional(),
  department: z.string().optional(),
  designation: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const InfoItem = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, minWidth: 0 }}>
    <Box
      sx={{
        width: 36,
        height: 36,
        borderRadius: 2,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: (t) => alpha(t.palette.primary.main, t.palette.mode === 'light' ? 0.08 : 0.14),
        color: 'primary.main',
      }}
    >
      {icon}
    </Box>
    <Box sx={{ minWidth: 0 }}>
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: '0.62rem' }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', mt: 0.25 }} noWrap>
        {value}
      </Typography>
    </Box>
  </Box>
);

const SectionHeader = ({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle?: string }) => (
  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 3 }}>
    <Box
      sx={{
        width: 40,
        height: 40,
        borderRadius: 2.5,
        bgcolor: (t) => alpha(t.palette.primary.main, t.palette.mode === 'light' ? 0.08 : 0.14),
        color: 'primary.main',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Box>
      <Typography variant="h6" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  </Box>
);

const ProfilePage = () => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const { control, handleSubmit } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      email: user?.email ?? '',
      mobile: user?.mobile ?? '',
      department: user?.department ?? '',
      designation: user?.designation ?? '',
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    dispatch(updateUser(data));
    dispatch(showSnackbar({ message: 'Profile updated successfully', severity: 'success' }));
  };

  if (!user) return null;

  const fullName = getFullName(user.firstName, user.lastName);

  return (
    <Box>
      <PageHeader
        title="Profile"
        subtitle="View and update your personal details"
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Profile' },
        ]}
      />

      <Card
        className="premium-enter"
        sx={{
          mb: 3,
          overflow: 'hidden',
          borderColor: 'divider',
          background: isLight
            ? 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
            : `linear-gradient(135deg, ${alpha('#13131a', 1)} 0%, ${alpha('#1e1b4b', 0.35)} 100%)`,
        }}
      >
        <Box sx={{ height: 4, bgcolor: 'primary.main' }} />
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Box sx={{ display: 'flex', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2.5, flexWrap: 'wrap' }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'primary.main',
                fontWeight: 700,
                fontSize: '1.75rem',
                border: 3,
                borderColor: (t) => alpha(t.palette.primary.main, 0.2),
                boxShadow: isLight
                  ? '0 8px 24px rgba(79, 70, 229, 0.2)'
                  : '0 8px 32px rgba(99, 102, 241, 0.35)',
              }}
            >
              {user.firstName.charAt(0)}
            </Avatar>

            <Box sx={{ flex: 1, minWidth: 220 }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: '"Sora", sans-serif',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: 'text.primary',
                  mb: 1,
                }}
              >
                {fullName}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                <Chip
                  icon={<SecurityIcon sx={{ fontSize: '16px !important' }} />}
                  label={ROLES[user.role]}
                  size="small"
                  color="primary"
                  sx={{ fontWeight: 600, height: 28 }}
                />
                {user.department && (
                  <Chip
                    label={user.department}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 600, height: 28, borderColor: 'divider' }}
                  />
                )}
              </Stack>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(160px, 1fr))' },
                gap: 2,
                width: { xs: '100%', sm: 'auto' },
                minWidth: { sm: 320 },
              }}
            >
              <InfoItem icon={<EmailOutlinedIcon sx={{ fontSize: 18 }} />} label="Email" value={user.email} />
              <InfoItem
                icon={<AccessTimeIcon sx={{ fontSize: 18 }} />}
                label="Last login"
                value={user.lastLogin ? formatDate(user.lastLogin) : 'N/A'}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card className="premium-enter" sx={{ '--enter-delay': '60ms' } as CSSProperties}>
            <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
              <SectionHeader
                icon={<PersonIcon fontSize="small" />}
                title="Personal information"
                subtitle="Update your name and contact details"
              />

              <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="firstName" control={control} label="First name" margin="dense" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="lastName" control={control} label="Last name" margin="dense" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="email" control={control} label="Email address" type="email" margin="dense" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="mobile" control={control} label="Mobile number" margin="dense" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="department" control={control} label="Department" margin="dense" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormTextField name="designation" control={control} label="Designation" margin="dense" />
                  </Grid>
                </Grid>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                  <Button type="submit" variant="contained" startIcon={<SaveIcon />} sx={{ px: 3 }}>
                    Save changes
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={3}>
            <Card className="premium-enter" sx={{ '--enter-delay': '120ms' } as CSSProperties}>
              <CardContent sx={{ p: 3 }}>
                <SectionHeader
                  icon={<BadgeIcon fontSize="small" />}
                  title="Account overview"
                  subtitle="Your portal access details"
                />
                <Stack spacing={2.5}>
                  <InfoItem icon={<SecurityIcon sx={{ fontSize: 18 }} />} label="Role" value={ROLES[user.role]} />
                  <InfoItem
                    icon={<BusinessIcon sx={{ fontSize: 18 }} />}
                    label="Department"
                    value={user.department ?? 'Not set'}
                  />
                  <InfoItem
                    icon={<WorkIcon sx={{ fontSize: 18 }} />}
                    label="Designation"
                    value={user.designation ?? 'Not set'}
                  />
                  <InfoItem
                    icon={<PhoneIcon sx={{ fontSize: 18 }} />}
                    label="Mobile"
                    value={user.mobile ?? 'Not set'}
                  />
                </Stack>
              </CardContent>
            </Card>

            <Card
              className="premium-enter"
              sx={{
                '--enter-delay': '180ms',
                bgcolor: (t) => alpha(t.palette.primary.main, t.palette.mode === 'light' ? 0.04 : 0.08),
                borderColor: (t) => alpha(t.palette.primary.main, 0.15),
              } as CSSProperties}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif', mb: 1 }}>
                  Account status
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65, mb: 2 }}>
                  Your account is active and synced with the enterprise directory.
                </Typography>
                <Chip label="Active" size="small" color="success" sx={{ fontWeight: 600 }} />
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProfilePage;
