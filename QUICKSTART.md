# Companies Directory - Quick Start Guide

## Installation & Running

### Step 1: Install Dependencies
```bash
cd company-directory
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The app will automatically open at `http://localhost:3000`

## What to Test

### 1. **Search Companies**
- Type in the "Search Companies" field
- Try searching for: "Tech", "New York", "Finance"
- Results update in real-time

### 2. **Filter by Industry**
- Click the "Industry" dropdown
- Select any industry (e.g., "Software Development")
- View only companies in that industry

### 3. **Filter by Location**
- Click the "Location" dropdown
- Select any location (e.g., "San Francisco, CA")
- View only companies in that location

### 4. **Combine Filters**
- Set Industry = "Software Development"
- Set Location = "San Francisco, CA"
- Type "Tech" in search
- See results matching all criteria

### 5. **Clear Filters**
- Click the "Clear Filters" button
- All filters reset and all companies display

### 6. **Sort Companies**
- Select a sort field from the dropdown: "Company Name", "Industry", "Location", "Employees", "Founded Year"
- Click the arrow button to toggle between ascending ↑ and descending ↓

### 7. **Paginate**
- Select items per page: 3, 6, 9, or 12
- Use page numbers at the bottom to navigate
- Use "First" and "Last" buttons for quick navigation

### 8. **Hover Effects**
- Hover over company cards to see lift and shadow animation
- Click website links to visit company websites

## Project Structure Overview

```
src/
├── components/          # Reusable React components
│   ├── CompanyList.jsx          # Displays companies as cards
│   ├── FilterControls.jsx       # Search and filter dropdowns
│   ├── SortingControls.jsx      # Sort options
│   └── PaginationControls.jsx   # Pagination controls
├── context/
│   └── CompanyContext.js        # Global state with Context API
├── services/
│   └── api.js                   # Data fetching and utilities
└── App.js                       # Main component
```

## Features Checklist

✅ **Core Requirements:**
- [x] Responsive UI with React
- [x] Display companies in cards
- [x] Filter by name, location, industry
- [x] Search functionality
- [x] Loading/error states
- [x] State management (Context API)

✅ **Bonus Features:**
- [x] Pagination (3, 6, 9, 12 items per page)
- [x] Sorting (5 different fields)
- [x] Material-UI styling
- [x] Fully responsive design
- [x] Smooth animations

## API Data Flow

1. App loads → CompanyContext fetches from `public/companies.json`
2. Data loads → Components display all companies
3. User filters → State updates → Components re-render with filtered data
4. User sorts → State updates → Components re-render with sorted data
5. User paginates → State updates → Show relevant page

## Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Troubleshooting

**Port 3000 already in use?**
```bash
# Try a different port
PORT=3001 npm start
```

**Dependencies issue?**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

## Sample Companies in Database

- TechCorp Solutions (San Francisco, Software Development)
- Global Finance Inc (New York, Finance)
- GreenEnergy Corp (Austin, Renewable Energy)
- HealthPlus Medical (Boston, Healthcare)
- RetailMax (Chicago, Retail)
- And 10 more companies...

Enjoy exploring the Companies Directory! 🚀
