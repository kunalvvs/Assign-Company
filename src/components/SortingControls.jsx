import React from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  Paper,
  Grid,
  Typography,
  Chip,
} from '@mui/material';
import { ArrowUpward, ArrowDownward, Sort } from '@mui/icons-material';
import { useCompanyContext } from '../context/CompanyContext';

const SortingControls = () => {
  const { sorting, setSort } = useCompanyContext();

  const handleSortChange = (event) => {
    setSort(event.target.value, sorting.sortOrder);
  };

  const handleSortOrderChange = () => {
    const newOrder = sorting.sortOrder === 'asc' ? 'desc' : 'asc';
    setSort(sorting.sortBy, newOrder);
  };

  const sortOptions = [
    { value: 'name', label: 'Company Name' },
    { value: 'industry', label: 'Industry' },
    { value: 'location', label: 'Location' },
    { value: 'employees', label: 'Employees' },
    { value: 'founded', label: 'Founded Year' },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        mb: 3,
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.05) 0%, rgba(37, 99, 235, 0.05) 100%)',
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'rgba(124, 58, 237, 0.15)',
      }}
    >
      <Grid container spacing={2} alignItems="center">
        <Grid item>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Sort sx={{ color: 'secondary.main', fontSize: 24 }} />
            <Typography variant="subtitle1" fontWeight={700} color="text.primary">
              Sort By:
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} sm="auto" sx={{ minWidth: 220 }}>
          <FormControl fullWidth size="medium">
            <InputLabel>Sort Field</InputLabel>
            <Select
              value={sorting.sortBy}
              onChange={handleSortChange}
              label="Sort Field"
              sx={{
                backgroundColor: 'white',
                borderRadius: 2,
                fontWeight: 600,
                '& .MuiSelect-select': {
                  py: 1.5,
                },
              }}
            >
              {sortOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item>
          <Tooltip
            title={sorting.sortOrder === 'asc' ? 'Ascending Order' : 'Descending Order'}
            arrow
          >
            <IconButton
              onClick={handleSortOrderChange}
              size="large"
              sx={{
                background: sorting.sortOrder === 'asc' 
                  ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                  : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: 'white',
                width: 48,
                height: 48,
                boxShadow: sorting.sortOrder === 'asc'
                  ? '0 4px 12px rgba(16, 185, 129, 0.3)'
                  : '0 4px 12px rgba(239, 68, 68, 0.3)',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'scale(1.1) rotate(10deg)',
                  boxShadow: sorting.sortOrder === 'asc'
                    ? '0 6px 16px rgba(16, 185, 129, 0.4)'
                    : '0 6px 16px rgba(239, 68, 68, 0.4)',
                },
              }}
            >
              {sorting.sortOrder === 'asc' ? (
                <ArrowUpward sx={{ fontSize: 22 }} />
              ) : (
                <ArrowDownward sx={{ fontSize: 22 }} />
              )}
            </IconButton>
          </Tooltip>
        </Grid>

        <Grid item sx={{ ml: 'auto' }}>
          <Chip
            label={sorting.sortOrder === 'asc' ? 'Ascending ↑' : 'Descending ↓'}
            sx={{
              background: sorting.sortOrder === 'asc'
                ? 'linear-gradient(135deg, #10b98115 0%, #05966915 100%)'
                : 'linear-gradient(135deg, #ef444415 0%, #dc262615 100%)',
              color: sorting.sortOrder === 'asc' ? '#059669' : '#dc2626',
              fontWeight: 700,
              fontSize: '0.85rem',
              height: 32,
              borderRadius: 2,
              border: '1px solid',
              borderColor: sorting.sortOrder === 'asc' ? '#10b98130' : '#ef444430',
            }}
          />
        </Grid>
      </Grid>
    </Paper>
  );
};

export default SortingControls;
