import { useMemo, useState } from 'react';
import { Grid, Card, CardContent, Typography, Box, Stack } from '@mui/material';
import AppsIcon from '@mui/icons-material/Apps';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import StarIcon from '@mui/icons-material/Star';
import HistoryIcon from '@mui/icons-material/History';
import WelcomeBanner from '@/components/common/WelcomeBanner';
import StatCard from '@/components/cards/StatCard';
import SectionTitle from '@/components/common/SectionTitle';
import SearchBar from '@/components/common/SearchBar';
import CategoryChips from '@/components/common/CategoryChips';
import ApplicationCard from '@/components/cards/ApplicationCard';
import EmptyState from '@/components/common/EmptyState';
import { useAppSelector } from '@/store/hooks';
import { useGetApplicationsQuery, useGetCredentialsQuery } from '@/store/api/apiSlice';
import { filterApplicationsByRole, getCategoryFilterOptions } from '@/constants/mockData';
import { formatDate } from '@/utils/helpers';
import { useFavorites } from '@/hooks/useFavorites';
import { useRecentApps } from '@/hooks/useRecentApps';

const DashboardPage = () => {
  const user = useAppSelector((state) => state.auth.user);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { recentIds, addRecent } = useRecentApps();

  const { data: applications = [] } = useGetApplicationsQuery();
  const { data: credentials = [] } = useGetCredentialsQuery();

  const categoryOptions = useMemo(() => {
    if (!user) return [];
    return getCategoryFilterOptions(filterApplicationsByRole(applications, user.role));
  }, [applications, user]);

  const visibleApps = useMemo(() => {
    if (!user) return [];
    let apps = filterApplicationsByRole(applications, user.role);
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
    return apps;
  }, [applications, user, search, category]);

  const favoriteApps = useMemo(
    () => visibleApps.filter((app) => favorites.includes(app.id)),
    [visibleApps, favorites],
  );

  const recentApps = useMemo(
    () =>
      recentIds
        .map((id) => visibleApps.find((app) => app.id === id))
        .filter(Boolean) as typeof visibleApps,
    [recentIds, visibleApps],
  );

  const handleLaunch = (url: string, appId: string) => {
    addRecent(appId);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const firstName = user?.firstName ?? 'User';

  return (
    <Box>
      {user && (
        <WelcomeBanner
          firstName={firstName}
          role={user.role}
          subtitle={`Last login ${user.lastLogin ? formatDate(user.lastLogin) : 'N/A'}`}
        />
      )}

      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {[
          { title: 'Applications', value: visibleApps.length, icon: <AppsIcon fontSize="small" />, subtitle: 'Available to you', color: 'primary.main' as const },
          { title: 'Credentials', value: credentials.length, icon: <VpnKeyIcon fontSize="small" />, subtitle: 'In vault', color: 'info.main' as const },
          { title: 'Favorites', value: favoriteApps.length, icon: <StarIcon fontSize="small" />, subtitle: 'Pinned apps', color: 'warning.main' as const },
          { title: 'Recent', value: recentApps.length, icon: <HistoryIcon fontSize="small" />, subtitle: 'Recently launched', color: 'success.main' as const },
        ].map((stat, index) => (
          <Grid key={stat.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard title={stat.title} value={stat.value} icon={stat.icon} color={stat.color} subtitle={stat.subtitle} index={index} />
          </Grid>
        ))}
      </Grid>

      {recentApps.length > 0 && (
        <Box sx={{ mb: 4 }} className="animate-fade-in-up stagger-2">
          <SectionTitle icon={<HistoryIcon fontSize="small" />} title="Recently used" />
          <Grid container spacing={2}>
            {recentApps.slice(0, 3).map((app, index) => (
              <Grid key={app.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <ApplicationCard application={app} compact index={index} onLaunch={(url) => handleLaunch(url, app.id)} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {favoriteApps.length > 0 && (
        <Box sx={{ mb: 4 }} className="animate-fade-in-up stagger-3">
          <SectionTitle icon={<StarIcon fontSize="small" />} title="Favorites" />
          <Grid container spacing={2}>
            {favoriteApps.map((app, index) => (
              <Grid key={app.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <ApplicationCard application={app} compact index={index} onLaunch={(url) => handleLaunch(url, app.id)} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <Card sx={{ mb: 3.5, borderRadius: 4 }} className="animate-fade-in-up stagger-4">
        <CardContent sx={{ p: 3 }}>
          <Stack spacing={2.5}>
            <SectionTitle icon={<AppsIcon fontSize="small" />} title="Discover applications" sx={{ mb: 0 }} />
            <SearchBar value={search} onChange={setSearch} placeholder="Search applications..." />
            <CategoryChips categories={categoryOptions} selected={category} onChange={setCategory} />
          </Stack>
        </CardContent>
      </Card>

      {visibleApps.length === 0 ? (
        <EmptyState
          title="No applications found"
          description="Try a different search term or category."
          actionLabel="Clear filters"
          onAction={() => {
            setSearch('');
            setCategory('All');
          }}
        />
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
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default DashboardPage;
