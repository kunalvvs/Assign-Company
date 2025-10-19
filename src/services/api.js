// API Service for fetching company data
// This uses a mock JSON file from the public folder

export const fetchCompanies = async () => {
  try {
    const response = await fetch('/companies.json');
    if (!response.ok) {
      throw new Error('Failed to fetch companies');
    }
    const data = await response.json();
    return data.companies;
  } catch (error) {
    console.error('Error fetching companies:', error);
    throw error;
  }
};

// Filter companies based on search term
export const filterCompanies = (companies, searchTerm) => {
  if (!searchTerm.trim()) return companies;
  
  const term = searchTerm.toLowerCase();
  return companies.filter(company =>
    company.name.toLowerCase().includes(term) ||
    company.location.toLowerCase().includes(term) ||
    company.industry.toLowerCase().includes(term)
  );
};

// Sort companies based on field and direction
export const sortCompanies = (companies, sortBy, sortOrder) => {
  const sorted = [...companies];
  
  sorted.sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Handle string comparisons
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
      return sortOrder === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    // Handle number comparisons
    if (sortOrder === 'asc') {
      return aValue - bValue;
    }
    return bValue - aValue;
  });
  
  return sorted;
};

// Paginate companies
export const paginateCompanies = (companies, page, itemsPerPage) => {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return companies.slice(startIndex, endIndex);
};

// Get unique values for filter options
export const getUniqueValues = (companies, field) => {
  return [...new Set(companies.map(company => company[field]))].sort();
};
