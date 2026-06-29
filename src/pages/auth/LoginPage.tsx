import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Typography,
  Alert,
  Divider,
  Avatar,
  alpha,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import FormTextField from '@/components/forms/FormTextField';
import FormPasswordField from '@/components/forms/FormPasswordField';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';
import { DEMO_LOGIN_ACCOUNTS, getDemoAccountDisplay } from '@/constants/demoAccounts';
import { ROLE_META } from '@/services/permissionService';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean(),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const { login, loading, error } = useAuth();
  const { control, handleSubmit, setValue } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const fillDemo = (email: string, password: string) => {
    setValue('email', email);
    setValue('password', password);
  };

  return (
    <Box component="form" onSubmit={handleSubmit(login)}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, fontFamily: '"Sora", sans-serif', letterSpacing: '-0.02em' }}>
        Welcome back
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.65 }}>
        Sign in to your enterprise portal
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      <FormTextField
        name="email"
        control={control}
        label="Email"
        type="email"
        autoComplete="email"
        margin="dense"
      />
      <FormPasswordField
        name="password"
        control={control}
        label="Password"
        autoComplete="current-password"
        margin="dense"
      />

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5, mb: 0.5 }}>
        <FormControlLabel
          control={
            <Controller
              name="rememberMe"
              control={control}
              render={({ field }) => (
                <Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)} size="small" />
              )}
            />
          }
          label={<Typography variant="body2">Remember me</Typography>}
        />
        <Link component={RouterLink} to={ROUTES.FORGOT_PASSWORD} variant="body2" sx={{ fontWeight: 500 }}>
          Forgot password?
        </Link>
      </Box>

      <Button
        type="submit"
        variant="contained"
        fullWidth
        size="large"
        disabled={loading}
        sx={{ mt: 2, py: 1.35, fontSize: '0.95rem', borderRadius: 2.5 }}
      >
        {loading ? 'Signing in...' : 'Sign in'}
      </Button>

      <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 2.5 }}>
        New here?{' '}
        <Link component={RouterLink} to={ROUTES.REGISTER} sx={{ fontWeight: 600 }}>
          Create account
        </Link>
      </Typography>

      <Divider sx={{ my: 2.5 }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, px: 1 }}>
          Try a demo account
        </Typography>
      </Divider>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1 }}>
        {DEMO_LOGIN_ACCOUNTS.map((account) => {
          const { name, subtitle } = getDemoAccountDisplay(account);
          const color = ROLE_META[account.user.role].color;
          const initials = `${account.user.firstName.charAt(0)}${account.user.lastName.charAt(0)}`;

          return (
            <Box
              key={account.email}
              onClick={() => fillDemo(account.email, account.password)}
              sx={{
                p: 1.25,
                borderRadius: 2.5,
                border: 1,
                borderColor: 'divider',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                transition: 'border-color 0.2s ease, background-color 0.2s ease, transform 0.15s ease',
                '&:hover': {
                  borderColor: alpha(color, 0.45),
                  bgcolor: alpha(color, isLight ? 0.06 : 0.12),
                  transform: 'translateY(-1px)',
                },
              }}
            >
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  bgcolor: alpha(color, 0.15),
                  color,
                  border: `1px solid ${alpha(color, 0.25)}`,
                }}
              >
                {initials}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.25, fontSize: '0.8rem' }} noWrap>
                  {name}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.25, fontSize: '0.68rem' }} noWrap>
                  {subtitle}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default LoginPage;
