import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Box, Button, Typography, Alert, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import FormTextField from '@/components/forms/FormTextField';
import FormPasswordField from '@/components/forms/FormPasswordField';
import { authService } from '@/services/authService';
import { ROUTES } from '@/constants/routes';

const signupSchema = z
  .object({
    firstName: z.string().min(2, 'First name is required'),
    lastName: z.string().min(2, 'Last name is required'),
    email: z.string().email('Enter a valid email'),
    mobile: z.string().min(10, 'Enter a valid mobile number'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type SignUpFormData = z.infer<typeof signupSchema>;

const RegisterPage = () => {
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm<SignUpFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data: SignUpFormData) => {
    try {
      setLoading(true);
      setError(null);
      const response = authService.signup(data);
      setSuccess(response.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Create account
      </Typography>
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <FormTextField name="firstName" control={control} label="First Name" />
      <FormTextField name="lastName" control={control} label="Last Name" />
      <FormTextField name="email" control={control} label="Email" type="email" />
      <FormTextField name="mobile" control={control} label="Mobile Number" />
      <FormPasswordField name="password" control={control} label="Password" />
      <FormPasswordField name="confirmPassword" control={control} label="Confirm Password" />
      <Button type="submit" variant="contained" fullWidth size="large" disabled={loading} sx={{ mt: 2 }}>
        {loading ? 'Creating account...' : 'Sign up'}
      </Button>
      <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
        Already have an account?{' '}
        <Link component={RouterLink} to={ROUTES.LOGIN}>
          Sign in
        </Link>
      </Typography>
    </Box>
  );
};

export default RegisterPage;
