# Companies Directory - React Frontend Application

A fully functional React-based frontend application that displays company data with advanced filtering, sorting, and pagination features. This project showcases modern React patterns including hooks, Context API, and Material-UI components.

## 🎯 Objective

To design and implement a responsive React application that consumes APIs and displays company data with filtering features, state management, and a polished user interface.

## ✨ Features Implemented

### Core Features
- ✅ **Responsive UI** - Built with Material-UI for consistent design across all screen sizes
- ✅ **Company Display** - Card-based layout with detailed company information
- ✅ **Filter Controls** - Filter by:
  - Company name (search input)
  - Industry (dropdown)
  - Location (dropdown)
- ✅ **Search Functionality** - Real-time search across name, location, and industry
- ✅ **State Management** - React Context API with useReducer pattern
- ✅ **Loading States** - User-friendly loading indicators
- ✅ **Error Handling** - Graceful error messages when data fails to load

### Bonus Features ✨
- ✅ **Pagination** - Navigate through pages with configurable items per page (3, 6, 9, or 12 companies)
- ✅ **Sorting** - Sort by:
  - Company Name (A-Z)
  - Industry
  - Location
  - Number of Employees
  - Founded Year
- ✅ **Ascending/Descending** - Toggle sort order with visual indicators
- ✅ **Responsive Design** - Mobile, tablet, and desktop layouts
- ✅ **Material-UI Theming** - Professional color scheme and typography
- ✅ **Smooth Animations** - Hover effects and page transitions

## 📁 Project Structure

```
company-directory/
├── public/
│   ├── companies.json          # Mock company data
│   ├── index.html
│   └── ...other assets
├── src/
│   ├── components/
│   │   ├── CompanyList.jsx          # Card layout displaying companies
│   │   ├── FilterControls.jsx       # Search and filter dropdowns
│   │   ├── PaginationControls.jsx   # Pagination controls
│   │   └── SortingControls.jsx      # Sort options
│   ├── context/
│   │   └── CompanyContext.js        # Global state management
│   ├── services/
│   │   └── api.js                   # API calls and data utilities
│   ├── App.js                       # Main application component
│   ├── App.css                      # Custom styles
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v12+)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd company-directory
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔧 Technologies Used

### Frontend
- **React** - UI library
- **Material-UI (MUI)** - Component library and styling
- **React Hooks** - State management (useState, useEffect, useReducer, useContext)
- **Context API** - Global state management

### Data
- **Mock JSON** - Static company data in `public/companies.json`

### Styling
- **Material-UI Components** - Pre-built responsive components
- **Custom CSS** - Additional styling in App.css and index.css

## 📊 Data Structure

Each company object contains:
```javascript
{
  "id": 1,
  "name": "TechCorp Solutions",
  "location": "San Francisco, CA",
  "industry": "Software Development",
  "employees": 250,
  "description": "Company description",
  "founded": 2010,
  "website": "https://example.com"
}
```

## 💾 State Management

### Global State (CompanyContext)
- `companies` - All companies from API
- `filteredCompanies` - Companies after applying filters and sorting
- `paginatedCompanies` - Currently displayed companies
- `filters` - Search term, industry, location
- `sorting` - Sort field and order
- `pagination` - Current page and items per page
- `loading` - Loading state
- `error` - Error messages

### Actions
- Set search term
- Set industry/location filters
- Set sorting options
- Change page
- Change items per page

## 🎨 UI Components

### CompanyList.jsx
Displays companies in a responsive grid of Material-UI Cards. Each card shows:
- Company name
- Industry (as a chip)
- Description
- Location (with icon)
- Employee count (with icon)
- Founded year (with icon)
- Website link (with icon)

### FilterControls.jsx
Provides filtering options:
- Search input for real-time search
- Industry dropdown with unique values
- Location dropdown with unique values
- Clear filters button

### SortingControls.jsx
Sorting interface with:
- Dropdown to select sort field
- Toggle button to change order (ascending/descending)
- Visual indicator of current sort order

### PaginationControls.jsx
Pagination UI with:
- Page information display
- Dropdown to select items per page
- Material-UI Pagination component with first/last page buttons

## 🔄 Data Flow

1. **Fetch Data** - On component mount, `CompanyContext` fetches companies from `public/companies.json`
2. **Apply Filters** - Filter companies based on search, industry, and location
3. **Apply Sorting** - Sort filtered companies by selected field and order
4. **Apply Pagination** - Slice data for current page display
5. **Render** - Display paginated companies in CompanyList component

## 🛠️ Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (not recommended)
npm run eject
```

## 📱 Responsive Breakpoints

The app is fully responsive using Material-UI's Grid system:
- **Mobile (xs)** - Full width single column
- **Tablet (sm, md)** - 2-3 columns
- **Desktop (lg, xl)** - 3-4 columns

## 🎯 Features Breakdown

### Search Functionality
- Real-time filtering as you type
- Searches across company name, location, and industry
- Case-insensitive matching

### Filter System
- Dropdown filters with dynamically generated options
- Multiple filters work together (AND logic)
- Reset to initial state with "Clear Filters" button

### Sorting
- Multiple sort fields (name, industry, location, employees, founded)
- Ascending/descending toggle
- Alphabetical sort for strings
- Numeric sort for numbers

### Pagination
- Customizable items per page
- Navigate between pages
- Shows current range and total count
- Smooth scroll to top on page change

## 🎨 Theme Customization

Edit the theme in `App.js`:
```javascript
const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
    background: { default: '#fafafa' },
  },
});
```

## 🔍 Key Code Patterns

### Context Hook Usage
```javascript
const { companies, filters, setSearchTerm } = useCompanyContext();
```

### Reducer Pattern
Centralized state updates with clear action types for predictable state management.

### Custom Hooks
`useCompanyContext()` - Custom hook to access global state with error handling.

## ✅ Testing the Application

1. **Search** - Type in the search box to filter by company name, location, or industry
2. **Filter** - Use dropdowns to filter by industry and location
3. **Sort** - Select a sort field and toggle ascending/descending
4. **Paginate** - Change items per page and navigate between pages
5. **Combine** - Use multiple features together to narrow down results

## 🚀 Performance Optimizations

- Efficient filtering and sorting algorithms
- Memoized filter options to prevent unnecessary recalculations
- Context-based state to minimize prop drilling
- Material-UI optimized components

## 📝 Future Enhancement Ideas

- Add backend API integration (Node.js + Express + MongoDB)
- Implement infinite scroll
- Add company detail modal
- Export data to CSV
- Add favorites/bookmarks
- Dark mode toggle
- Advanced filtering (employee range, founding year range)
- Analytics dashboard

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as part of a React frontend development assignment.

---

## 🎓 Learning Outcomes

This project demonstrates:
- React hooks and functional components
- Context API for state management
- Material-UI integration and theming
- Component composition and reusability
- Responsive design patterns
- API integration (mock)
- Error handling and loading states
- Advanced filtering and sorting algorithms
- Pagination implementation
