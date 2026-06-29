import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Box, Button, Typography, Alert, Link } from '@mui/material';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import FormTextField from '@/components/forms/FormTextField';
import FormPasswordField from '@/components/forms/FormPasswordField';
import { authService } from '@/services/authService';
import { ROUTES } from '@/constants/routes';

const schema = z
  .object({
    email: z.string().email(),
    otp: z.string().length(6, 'OTP must be 6 digits'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type FormData = z.infer<typeof schema>;

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const emailFromState = (location.state as { email?: string })?.email ?? '';
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: emailFromState, otp: '', password: '', confirmPassword: '' },
  });

  const onSubmit = (data: FormData) => {
    try {
      setLoading(true);
      setError(null);
      authService.verifyOtp({ email: data.email, otp: data.otp });
      const response = authService.resetPassword(data);
      setSuccess(response.message);
      setTimeout(() => navigate(ROUTES.LOGIN), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Reset password
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Use OTP 123456 for demo verification.
      </Typography>
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <FormTextField name="email" control={control} label="Email" type="email" />
      <FormTextField name="otp" control={control} label="OTP" />
      <FormPasswordField name="password" control={control} label="New Password" />
      <FormPasswordField name="confirmPassword" control={control} label="Confirm Password" />
      <Button type="submit" variant="contained" fullWidth size="large" disabled={loading} sx={{ mt: 2 }}>
        {loading ? 'Resetting...' : 'Reset password'}
      </Button>
      <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
        <Link component={RouterLink} to={ROUTES.LOGIN}>
          Back to login
        </Link>
      </Typography>
    </Box>
  );
};

export default ResetPasswordPage;
