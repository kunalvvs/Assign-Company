# Component Documentation

## Overview

This document describes all React components in the Companies Directory application.

---

## 🏗️ Component Hierarchy

```
App.js (Root)
│
├── AppBar (Material-UI)
│   └── Toolbar with logo and title
│
└── Container
    ├── FilterControls
    ├── SortingControls
    ├── CompanyList
    │   └── Grid with Company Cards
    └── PaginationControls
```

---

## Components

### 1. **App.js** - Root Component

Main application component that:
- Provides CompanyProvider wrapper for state management
- Sets up Material-UI theme
- Combines all child components
- Manages app layout structure

**Props:** None

**State:** Managed by CompanyContext

**Key Features:**
- Sticky header with logo and title
- Material-UI theme provider
- Responsive container layout

```javascript
// Theme customization example
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
  },
});
```

---

### 2. **FilterControls.jsx** - Filter Component

Provides UI for filtering companies with:
- **Search Input** - Real-time search
- **Industry Dropdown** - Filter by industry
- **Location Dropdown** - Filter by location
- **Clear Button** - Reset all filters

**Props:** None (Uses Context)

**Context Used:**
- `companies` - Get all companies for filter options
- `filters` - Current filter state
- `setSearchTerm()` - Update search
- `setIndustryFilter()` - Update industry filter
- `setLocationFilter()` - Update location filter

**Key Functions:**
- `handleClearFilters()` - Reset all filters to empty

**Derived State:**
- `industries` - Unique industry values from companies
- `locations` - Unique location values from companies

**Example Usage:**
```
- Type "tech" in search → Filters to companies with "tech" in name/industry/location
- Select "Software Development" → Shows only software companies
- Select "San Francisco, CA" → Shows only SF companies
- Click "Clear Filters" → All filters reset
```

---

### 3. **SortingControls.jsx** - Sort Component

Provides sorting options for companies:
- **Sort Field Selector** - Choose what to sort by
- **Sort Order Toggle** - Ascending/Descending toggle

**Props:** None (Uses Context)

**Context Used:**
- `sorting` - Current sort state
- `setSort(sortBy, sortOrder)` - Update sort

**Sort Options:**
1. Company Name
2. Industry
3. Location
4. Employees (number)
5. Founded Year (number)

**Sorting Logic:**
- **Strings:** Alphabetical comparison (case-insensitive)
- **Numbers:** Numeric comparison
- **Ascending:** A-Z or lowest to highest
- **Descending:** Z-A or highest to lowest

**Example Usage:**
```
- Sort by "Company Name" + Ascending → A-Z order
- Sort by "Employees" + Descending → Most employees first
- Toggle arrow button → Change sort order
```

---

### 4. **CompanyList.jsx** - Display Component

Displays companies in a responsive grid of Material-UI Cards.

**Props:** None (Uses Context)

**Context Used:**
- `paginatedCompanies` - Companies to display
- `loading` - Loading state
- `error` - Error message

**Card Content:**
- Company name (blue, bold)
- Industry badge (chip)
- Description
- Location (with 📍 icon)
- Employee count (with 👥 icon)
- Founded year (with 📅 icon)
- Website link (with 🌐 icon)

**Responsive Grid:**
- Mobile: 1 column (xs={12})
- Tablet: 2 columns (sm={6})
- Desktop: 3 columns (md={4})

**States:**
- **Loading:** Shows "Loading companies..." message
- **Error:** Shows error message in red
- **Empty:** Shows "No companies found..." message
- **Success:** Shows company cards in grid

**Hover Effects:**
- Card lifts up (translateY -8px)
- Shadow increases
- Smooth animation

**Example Card Data:**
```javascript
{
  name: "TechCorp Solutions",
  industry: "Software Development",
  location: "San Francisco, CA",
  employees: 250,
  founded: 2010,
  description: "Leading cloud solutions provider",
  website: "https://techcorp.com"
}
```

---

### 5. **PaginationControls.jsx** - Pagination Component

Manages pagination of company list.

**Props:** None (Uses Context)

**Context Used:**
- `filteredCompanies` - Total items to paginate
- `pagination` - Current page and items per page
- `setPage(page)` - Update current page
- `setItemsPerPage(count)` - Update items per page

**Features:**
- Display range info (e.g., "Showing 1 to 6 of 15 companies")
- Items per page selector (3, 6, 9, 12)
- Pagination component with numbered pages
- First/Last page buttons
- Auto-scroll to top on page change

**Items Per Page Options:**
- 3 items per page
- 6 items per page (default)
- 9 items per page
- 12 items per page

**Calculation:**
```javascript
totalPages = Math.ceil(filteredCompanies.length / itemsPerPage)
startIndex = (page - 1) * itemsPerPage
endIndex = startIndex + itemsPerPage
```

**Example Usage:**
```
- 15 companies, 6 items per page → 3 total pages
- Page 1: items 1-6
- Page 2: items 7-12
- Page 3: items 13-15
```

---

## 🔄 Context: CompanyContext.js

Global state management using React Context API and useReducer.

### Initial State
```javascript
{
  companies: [],                    // All companies
  filteredCompanies: [],           // After filters/sort
  paginatedCompanies: [],          // Current page companies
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
}
```

### Actions

| Action | Payload | Effect |
|--------|---------|--------|
| `FETCH_START` | - | Set loading=true |
| `FETCH_SUCCESS` | companies[] | Load companies, set loading=false |
| `FETCH_ERROR` | error message | Set error, loading=false |
| `SET_SEARCH` | searchTerm | Update search, reset page to 1 |
| `SET_INDUSTRY_FILTER` | industry | Update industry, reset page to 1 |
| `SET_LOCATION_FILTER` | location | Update location, reset page to 1 |
| `SET_SORT` | {sortBy, sortOrder} | Update sort, reset page to 1 |
| `SET_PAGE` | page number | Update current page |
| `SET_ITEMS_PER_PAGE` | count | Update items per page, reset page to 1 |
| `UPDATE_FILTERED_AND_PAGINATED` | {filteredCompanies, paginatedCompanies} | Update display data |

### Hook Methods

```javascript
const {
  companies,                    // All fetched companies
  filteredCompanies,           // After filters/sort
  paginatedCompanies,          // Paginated results
  filters,                     // Current filters
  sorting,                     // Current sort
  pagination,                  // Current page info
  loading,                     // Loading state
  error,                       // Error message
  setSearchTerm,               // Update search
  setIndustryFilter,           // Update industry filter
  setLocationFilter,           // Update location filter
  setSort,                     // Update sort
  setPage,                     // Update page
  setItemsPerPage,             // Update items per page
} = useCompanyContext();
```

---

## 🔧 Services: api.js

Utility functions for data manipulation and API calls.

### Functions

#### `fetchCompanies()`
Fetches companies from mock JSON file.
```javascript
const companies = await fetchCompanies();
// Returns: Array of company objects
```

#### `filterCompanies(companies, searchTerm)`
Filters companies by search term in name, location, or industry.
```javascript
const filtered = filterCompanies(companies, 'tech');
```

#### `sortCompanies(companies, sortBy, sortOrder)`
Sorts companies by specified field and order.
```javascript
const sorted = sortCompanies(companies, 'employees', 'desc');
```

#### `paginateCompanies(companies, page, itemsPerPage)`
Returns paginated slice of companies.
```javascript
const paginated = paginateCompanies(companies, 2, 6);
```

#### `getUniqueValues(companies, field)`
Gets unique values for a field (used for filter dropdowns).
```javascript
const industries = getUniqueValues(companies, 'industry');
```

---

## 🎨 Styling

### Material-UI Theme
```javascript
{
  palette: {
    primary: '#1976d2',      // Blue
    secondary: '#dc004e',    // Pink
    background: '#fafafa',   // Light gray
  },
}
```

### Component Colors
- **Headers:** Primary blue (#1976d2)
- **Chips/Badges:** Primary blue
- **Buttons:** Material-UI defaults
- **Icons:** Various colors (location=orange, employees=green, etc.)

### Responsive Breakpoints
- **xs:** 0px (mobile)
- **sm:** 600px (tablet)
- **md:** 960px (desktop)
- **lg:** 1280px (large desktop)
- **xl:** 1920px (extra large)

---

## 📊 Data Flow Diagram

```
CompanyProvider (Root)
    ↓
useReducer Hook
    ↓
    ├─→ Fetch Companies (useEffect)
    │      ↓
    │   public/companies.json
    │      ↓
    │   Update filteredCompanies
    │
    ├─→ Apply Filters
    │      ↓
    │   filterCompanies()
    │      ↓
    │   filterByIndustry()
    │      ↓
    │   filterByLocation()
    │
    ├─→ Apply Sorting
    │      ↓
    │   sortCompanies()
    │
    ├─→ Apply Pagination
    │      ↓
    │   paginateCompanies()
    │
    └─→ Render Components
           ↓
        CompanyList (display)
```

---

## 🧪 Testing Scenarios

### Scenario 1: Basic Load
1. App loads
2. Loading state shows
3. Companies load from JSON
4. All 15 companies display

### Scenario 2: Single Filter
1. Select Industry = "Software Development"
2. Shows 3 companies
3. Other filters remain empty

### Scenario 3: Combined Filters
1. Search = "tech"
2. Industry = "Software Development"
3. Location = "San Francisco, CA"
4. Shows 1 company matching all criteria

### Scenario 4: Sorting
1. Sort by "Employees" + Descending
2. Shows RetailMax (5000 employees) first
3. Shows DataViz Analytics (200 employees) last

### Scenario 5: Pagination
1. Set 3 items per page
2. Shows 1-3 on page 1
3. Shows 4-6 on page 2
4. Shows 7-9 on page 3
5. Total 5 pages for 15 companies

---

## 🐛 Error Handling

### Error Scenarios
1. **Fetch Failed:** Show "Error loading companies"
2. **No Results:** Show "No companies found matching your filters"
3. **Invalid Data:** Graceful fallback to empty state

### User Feedback
- Loading spinner/message during data fetch
- Clear error messages in red
- Empty state message when no results
- Pagination info shows current range

---

## 🔐 Props & Context Validation

All components use Context API and don't require props. Error handling includes:
```javascript
export const useCompanyContext = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompanyContext must be used within CompanyProvider');
  }
  return context;
};
```

---

## 📝 Code Quality

- **Functional Components** - All modern React patterns
- **Hooks Only** - No class components
- **Context API** - Clean state management
- **Material-UI** - Consistent, professional styling
- **Responsive Design** - Mobile-first approach
- **Error Boundaries** - Graceful error handling
- **Performance** - Memoized selectors, efficient algorithms

---

For more information, see `README_DETAILED.md` and `QUICKSTART.md`.
