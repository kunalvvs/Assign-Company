import React from 'react';
import { Container, Box, Typography, AppBar, Toolbar, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { Business } from '@mui/icons-material';
import './App.css';
import { CompanyProvider } from './context/CompanyContext';
import CompanyList from './components/CompanyList';
import FilterControls from './components/FilterControls';
import SortingControls from './components/SortingControls';
import PaginationControls from './components/PaginationControls';

// Create a professional Material-UI theme with modern colors
const theme = createTheme({
  palette: {
    primary: {
      main: '#2563eb', // Modern blue
      light: '#60a5fa',
      dark: '#1e40af',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#7c3aed', // Modern purple
      light: '#a78bfa',
      dark: '#5b21b6',
    },
    success: {
      main: '#10b981',
      light: '#34d399',
      dark: '#059669',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.02em',
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    ...Array(20).fill('0 25px 50px -12px rgba(0, 0, 0, 0.25)'),
  ],
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CompanyProvider>
        {/* Header with gradient background */}
        <AppBar 
          position="sticky" 
          elevation={0}
          sx={{ 
            background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <Toolbar sx={{ py: 1.5 }}>
            <Business sx={{ mr: 2, fontSize: 36 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
              >
                Companies Directory
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  opacity: 0.95,
                  fontSize: '0.875rem',
                  fontWeight: 500,
                }}
              >
                Explore and discover companies worldwide
              </Typography>
            </Box>
          </Toolbar>
        </AppBar>

        {/* Main Content with improved background */}
        <Box 
          sx={{ 
            minHeight: '100vh',
            background: 'linear-gradient(to bottom, #f8fafc 0%, #e2e8f0 100%)',
          }}
        >
          <Container maxWidth="xl" sx={{ py: 5 }}>
            <Box sx={{ mb: 4 }}>
              {/* Filter Controls */}
              <FilterControls />

              {/* Sorting Controls */}
              <SortingControls />

              {/* Company List */}
              <CompanyList />

              {/* Pagination Controls */}
              <PaginationControls />
            </Box>
          </Container>
        </Box>
      </CompanyProvider>
    </ThemeProvider>
  );
}

export default App;
