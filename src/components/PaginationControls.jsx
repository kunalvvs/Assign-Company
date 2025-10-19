import React from 'react';
import {
  Box,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Paper,
  Grid,
  Chip,
} from '@mui/material';
import { ViewModule } from '@mui/icons-material';
import { useCompanyContext } from '../context/CompanyContext';

const PaginationControls = () => {
  const {
    filteredCompanies,
    pagination,
    setPage,
    setItemsPerPage,
  } = useCompanyContext();

  const totalPages = Math.ceil(
    filteredCompanies.length / pagination.itemsPerPage
  );

  const handlePageChange = (event, value) => {
    setPage(value);
    // Scroll to top of list
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (event) => {
    setItemsPerPage(event.target.value);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mt: 4,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,1) 100%)',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'rgba(37, 99, 235, 0.1)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
      }}
    >
      <Grid container spacing={3} alignItems="center" justifyContent="space-between">
        <Grid item xs={12} sm="auto">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <ViewModule sx={{ color: 'primary.main', fontSize: 24 }} />
            <Box>
              <Typography variant="body2" fontWeight={600} color="text.primary">
                Showing {filteredCompanies.length > 0 ? (pagination.page - 1) * pagination.itemsPerPage + 1 : 0} to{' '}
                {Math.min(
                  pagination.page * pagination.itemsPerPage,
                  filteredCompanies.length
                )}{' '}
                of {filteredCompanies.length}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Total companies found
              </Typography>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} sm="auto">
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Items per page</InputLabel>
            <Select
              value={pagination.itemsPerPage}
              onChange={handleItemsPerPageChange}
              label="Items per page"
              sx={{
                backgroundColor: 'white',
                borderRadius: 2,
                fontWeight: 600,
                '&:hover': {
                  boxShadow: '0 2px 8px rgba(37, 99, 235, 0.15)',
                },
              }}
            >
              <MenuItem value={3}>3 per page</MenuItem>
              <MenuItem value={6}>6 per page</MenuItem>
              <MenuItem value={9}>9 per page</MenuItem>
              <MenuItem value={12}>12 per page</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Pagination
              count={totalPages}
              page={pagination.page}
              onChange={handlePageChange}
              color="primary"
              size="large"
              showFirstButton
              showLastButton
              sx={{
                '& .MuiPaginationItem-root': {
                  fontWeight: 600,
                  borderRadius: 2,
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'scale(1.1)',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
                  },
                },
                '& .Mui-selected': {
                  background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                  color: 'white',
                  fontWeight: 700,
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1e40af 0%, #5b21b6 100%)',
                  },
                },
              }}
            />
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default PaginationControls;
