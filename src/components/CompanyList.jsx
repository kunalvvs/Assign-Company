import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  Typography,
  Box,
  Chip,
  Link,
  Avatar,
  Divider,
  Stack,
} from '@mui/material';
import {
  Business,
  LocationOn,
  Group,
  CalendarToday,
  Language,
  TrendingUp,
} from '@mui/icons-material';
import { useCompanyContext } from '../context/CompanyContext';

const CompanyList = () => {
  const { paginatedCompanies, loading, error } = useCompanyContext();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <Typography variant="h6">Loading companies...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <Typography variant="h6" color="error">
          Error loading companies: {error}
        </Typography>
      </Box>
    );
  }

  if (paginatedCompanies.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <Typography variant="h6" color="textSecondary">
          No companies found matching your filters.
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {paginatedCompanies.map((company) => (
        <Grid item xs={12} sm={6} md={4} key={company.id}>
          <Card
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'visible',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'rgba(0, 0, 0, 0.08)',
              '&:hover': {
                transform: 'translateY(-12px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
                borderColor: 'primary.main',
                '& .company-avatar': {
                  transform: 'scale(1.1) rotate(5deg)',
                  boxShadow: '0 8px 16px rgba(37, 99, 235, 0.3)',
                },
              },
            }}
          >
            {/* Gradient header background */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 120,
                background: 'linear-gradient(135deg, #2563eb15 0%, #7c3aed15 100%)',
                borderRadius: '12px 12px 0 0',
                zIndex: 0,
              }}
            />

            <CardHeader
              sx={{ position: 'relative', zIndex: 1, pb: 0 }}
              avatar={
                <Avatar
                  className="company-avatar"
                  sx={{
                    bgcolor: 'primary.main',
                    width: 56,
                    height: 56,
                    fontSize: 24,
                    fontWeight: 700,
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {company.name.charAt(0)}
                </Avatar>
              }
              title={
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: 'text.primary',
                    fontSize: '1.1rem',
                    lineHeight: 1.3,
                  }}
                >
                  {company.name}
                </Typography>
              }
              subheader={
                <Chip
                  label={company.industry}
                  size="small"
                  sx={{
                    mt: 1,
                    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    height: 24,
                    '& .MuiChip-label': {
                      px: 1.5,
                    },
                  }}
                />
              }
            />

            <CardContent sx={{ flexGrow: 1, pt: 2 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mb: 2.5,
                  lineHeight: 1.6,
                  minHeight: 48,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {company.description}
              </Typography>

              <Divider sx={{ mb: 2, opacity: 0.6 }} />

              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <LocationOn sx={{ fontSize: 18, color: '#ef4444' }} />
                  <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                    {company.location}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Group sx={{ fontSize: 18, color: '#10b981' }} />
                  <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                    {company.employees.toLocaleString()} employees
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <CalendarToday sx={{ fontSize: 18, color: '#f59e0b' }} />
                  <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                    Founded {company.founded}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Language sx={{ fontSize: 18, color: '#8b5cf6' }} />
                  <Link
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="body2"
                    sx={{
                      textDecoration: 'none',
                      color: 'primary.main',
                      fontWeight: 600,
                      transition: 'all 0.2s',
                      '&:hover': {
                        color: 'secondary.main',
                        textDecoration: 'underline',
                      },
                    }}
                  >
                    Visit Website →
                  </Link>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default CompanyList;
