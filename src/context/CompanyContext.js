import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { fetchCompanies, filterCompanies, sortCompanies, paginateCompanies } from '../services/api';

const CompanyContext = createContext();

const initialState = {
  companies: [],
  filteredCompanies: [],
  loading: true,
  error: null,
  filters: {
    searchTerm: '',
    industry: '',
    location: '',
  },
  sorting: {
    sortBy: 'name',
    sortOrder: 'asc',
  },
  pagination: {
    page: 1,
    itemsPerPage: 6,
  },
  paginatedCompanies: [],
};

const companyReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    
    case 'FETCH_SUCCESS':
      return {
        ...state,
        companies: action.payload,
        filteredCompanies: action.payload,
        loading: false,
        error: null,
      };
    
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    
    case 'SET_SEARCH':
      return {
        ...state,
        filters: { ...state.filters, searchTerm: action.payload },
        pagination: { ...state.pagination, page: 1 },
      };
    
    case 'SET_INDUSTRY_FILTER':
      return {
        ...state,
        filters: { ...state.filters, industry: action.payload },
        pagination: { ...state.pagination, page: 1 },
      };
    
    case 'SET_LOCATION_FILTER':
      return {
        ...state,
        filters: { ...state.filters, location: action.payload },
        pagination: { ...state.pagination, page: 1 },
      };
    
    case 'SET_SORT':
      return {
        ...state,
        sorting: action.payload,
        pagination: { ...state.pagination, page: 1 },
      };
    
    case 'SET_PAGE':
      return {
        ...state,
        pagination: { ...state.pagination, page: action.payload },
      };
    
    case 'SET_ITEMS_PER_PAGE':
      return {
        ...state,
        pagination: { ...state.pagination, itemsPerPage: action.payload, page: 1 },
      };
    
    case 'UPDATE_FILTERED_AND_PAGINATED':
      return {
        ...state,
        filteredCompanies: action.payload.filteredCompanies,
        paginatedCompanies: action.payload.paginatedCompanies,
      };
    
    default:
      return state;
  }
};

export const CompanyProvider = ({ children }) => {
  const [state, dispatch] = useReducer(companyReducer, initialState);

  // Fetch companies on mount
  useEffect(() => {
    const loadCompanies = async () => {
      dispatch({ type: 'FETCH_START' });
      try {
        const data = await fetchCompanies();
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (error) {
        dispatch({ type: 'FETCH_ERROR', payload: error.message });
      }
    };
    loadCompanies();
  }, []);

  // Update filtered and paginated companies when dependencies change
  useEffect(() => {
    let filtered = state.companies;

    // Apply search filter
    if (state.filters.searchTerm) {
      filtered = filterCompanies(filtered, state.filters.searchTerm);
    }

    // Apply industry filter
    if (state.filters.industry) {
      filtered = filtered.filter(c => c.industry === state.filters.industry);
    }

    // Apply location filter
    if (state.filters.location) {
      filtered = filtered.filter(c => c.location === state.filters.location);
    }

    // Apply sorting
    filtered = sortCompanies(
      filtered,
      state.sorting.sortBy,
      state.sorting.sortOrder
    );

    // Apply pagination
    const paginated = paginateCompanies(
      filtered,
      state.pagination.page,
      state.pagination.itemsPerPage
    );

    dispatch({
      type: 'UPDATE_FILTERED_AND_PAGINATED',
      payload: {
        filteredCompanies: filtered,
        paginatedCompanies: paginated,
      },
    });
  }, [state.companies, state.filters, state.sorting, state.pagination]);

  const value = {
    ...state,
    dispatch,
    setSearchTerm: (searchTerm) =>
      dispatch({ type: 'SET_SEARCH', payload: searchTerm }),
    setIndustryFilter: (industry) =>
      dispatch({ type: 'SET_INDUSTRY_FILTER', payload: industry }),
    setLocationFilter: (location) =>
      dispatch({ type: 'SET_LOCATION_FILTER', payload: location }),
    setSort: (sortBy, sortOrder) =>
      dispatch({ type: 'SET_SORT', payload: { sortBy, sortOrder } }),
    setPage: (page) => dispatch({ type: 'SET_PAGE', payload: page }),
    setItemsPerPage: (itemsPerPage) =>
      dispatch({ type: 'SET_ITEMS_PER_PAGE', payload: itemsPerPage }),
  };

  return (
    <CompanyContext.Provider value={value}>{children}</CompanyContext.Provider>
  );
};

export const useCompanyContext = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompanyContext must be used within CompanyProvider');
  }
  return context;
};
