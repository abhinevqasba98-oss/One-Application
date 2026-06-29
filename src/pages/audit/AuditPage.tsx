import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Typography,
  alpha,
} from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import PageHeader from '@/components/common/PageHeader';
import { useGetAuditLogsQuery } from '@/store/api/apiSlice';
import { formatDate } from '@/utils/helpers';
import { cardHoverSx } from '@/theme';

const actionColors: Record<string, 'success' | 'info' | 'warning' | 'error' | 'default'> = {
  LOGIN: 'success',
  CREATE: 'info',
  UPDATE: 'warning',
  DELETE: 'error',
};

const AuditPage = () => {
  const { data: logs = [] } = useGetAuditLogsQuery();

  return (
    <Box>
      <PageHeader title="Audit Logs" subtitle="Track system activity and security events" />

      <Grid container spacing={2}>
        {logs.map((log) => (
          <Grid key={log.id} size={{ xs: 12, sm: 6 }}>
            <Card
              sx={{
                ...cardHoverSx,
                '&:hover': {
                  ...cardHoverSx['&:hover'],
                  borderColor: (t) => alpha(t.palette.primary.main, 0.15),
                },
              }}
            >
              <CardContent sx={{ p: 2.5, display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2.5,
                    bgcolor: (t) => alpha(t.palette.info.main, 0.1),
                    color: 'info.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <HistoryIcon fontSize="small" />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.75 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {log.user}
                    </Typography>
                    <Chip
                      label={log.action}
                      size="small"
                      color={actionColors[log.action] ?? 'default'}
                      sx={{ height: 22, fontSize: '0.68rem', fontWeight: 600 }}
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    {log.module} · {formatDate(log.timestamp)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AuditPage;
