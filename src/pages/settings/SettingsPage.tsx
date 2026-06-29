import { Box, Card, CardContent, Switch, FormControlLabel, Typography } from '@mui/material';
import PageHeader from '@/components/common/PageHeader';

const SettingsPage = () => (
  <Box>
    <PageHeader title="System Settings" subtitle="Configure portal-wide settings (Super Admin)" />

    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Security
        </Typography>
        <FormControlLabel control={<Switch defaultChecked />} label="Enable audit logging" />
        <FormControlLabel control={<Switch defaultChecked />} label="Require email verification on signup" />
        <FormControlLabel control={<Switch />} label="Enforce MFA for admin users" />
      </CardContent>
    </Card>
  </Box>
);

export default SettingsPage;
