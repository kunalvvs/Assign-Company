import React, { useMemo } from 'react';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Grid,
  Button,
  InputAdornment,
  Typography,
} from '@mui/material';
import { Clear, Search, FilterList } from '@mui/icons-material';
import { useCompanyContext } from '../context/CompanyContext';

const FilterControls = () => {
  const {
    companies,
    filters,
    setSearchTerm,
    setIndustryFilter,
    setLocationFilter,
  } = useCompanyContext();

  const industries = useMemo(() => {
    return [...new Set(companies.map((c) => c.industry))].sort();
  }, [companies]);

  const locations = useMemo(() => {
    return [...new Set(companies.map((c) => c.location))].sort();
  }, [companies]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setIndustryFilter('');
    setLocationFilter('');
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 3,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.95) 100%)',
        backdropFilter: 'blur(10px)',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'rgba(37, 99, 235, 0.1)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2.5 }}>
        <FilterList sx={{ mr: 1.5, color: 'primary.main', fontSize: 28 }} />
        <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
          Filter Companies
        </Typography>
      </Box>

      <Grid container spacing={2} alignItems="flex-end">
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Search Companies"
            placeholder="Type to search..."
            value={filters.searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            variant="outlined"
            size="medium"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'primary.main' }} />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'white',
                borderRadius: 2,
                transition: 'all 0.3s',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.15)',
                },
                '&.Mui-focused': {
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                },
              },
            }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <FormControl fullWidth size="medium">
            <InputLabel>Industry</InputLabel>
            <Select
              value={filters.industry}
              onChange={(e) => setIndustryFilter(e.target.value)}
              label="Industry"
              sx={{
                backgroundColor: 'white',
                borderRadius: 2,
                transition: 'all 0.3s',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.15)',
                },
                '&.Mui-focused': {
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                },
              }}
            >
              <MenuItem value="">
                <em>All Industries</em>
              </MenuItem>
              {industries.map((industry) => (
                <MenuItem key={industry} value={industry}>
                  {industry}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <FormControl fullWidth size="medium">
            <InputLabel>Location</InputLabel>
            <Select
              value={filters.location}
              onChange={(e) => setLocationFilter(e.target.value)}
              label="Location"
              sx={{
                backgroundColor: 'white',
                borderRadius: 2,
                transition: 'all 0.3s',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.15)',
                },
                '&.Mui-focused': {
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                },
              }}
            >
              <MenuItem value="">
                <em>All Locations</em>
              </MenuItem>
              {locations.map((location) => (
                <MenuItem key={location} value={location}>
                  {location}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<Clear />}
            onClick={handleClearFilters}
            sx={{
              height: 56,
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              borderRadius: 2,
              fontWeight: 600,
              fontSize: '0.95rem',
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
              transition: 'all 0.3s',
              '&:hover': {
                background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                boxShadow: '0 6px 16px rgba(239, 68, 68, 0.4)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Clear All Filters
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default FilterControls;
