# Quick Start Guide - React Frontend

## What Changed?

✅ **All HTML files converted to React JSX components**
✅ **Removed unused HTML files** (learn.html, classroom_home.html, teacher_v2.html, student.html, about.html)
✅ **Created modular React component structure**
✅ **Set up React Router for SPA navigation**
✅ **Organized CSS with component-scoped styles**
✅ **Updated package.json with React dependencies**
✅ **Updated Express server to serve React build**

## Before You Start

Make sure you have Node.js and npm installed:
```bash
node --version  # Should be v16 or higher
npm --version
```

## Setup Instructions

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Development Mode
To run the React app in development mode with hot reload:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`

### Step 3: Build for Production
To create an optimized production build:
```bash
npm run build
```

### Step 4: Run Production Server
To run the Express server serving the React build:
```bash
npm run start
```
or
```bash
npm run server
```

## Project Structure

```
frontend/
├── src/
│   ├── components/           # Reusable UI components
│   ├── pages/                # Route pages
│   ├── styles/               # CSS files
│   ├── App.js                # Main routing
│   └── index.js              # Entry point
├── public/
│   └── index.html            # HTML template
├── server.js                 # Production server
└── package.json
```

## Available Routes

| Route | Purpose |
|-------|---------|
| `/` | Home - AI Translator Demo |
| `/learn` | Learning Modules |
| `/classroom` | Classroom Role Selection |
| `/teacher` | Teacher Dashboard |
| `/student` | Student Learning View |

## Available Scripts

```bash
# Development
npm run dev              # Start React development server

# Production
npm run build            # Build optimized production bundle
npm run start            # Run production server (npm start)
npm run server           # Alternative way to run server

# Other
npm run eject            # Eject from react-scripts (⚠️ one-way!)
```

## Converting Static Files to React

If you need to add new pages or components:

1. Create a new component in `src/components/` or `src/pages/`
2. Import and use React hooks if needed
3. Add corresponding CSS in `src/styles/`
4. Update routing in `src/App.js` if it's a new page
5. Import necessary components into your component

### Example Component
```javascript
import React from 'react';
import '../styles/MyComponent.css';

function MyComponent() {
  return (
    <div className="my-component">
      <h1>Hello React!</h1>
    </div>
  );
}

export default MyComponent;
```

## Removing Old HTML Files

The following files were removed and replaced with React components:
- ❌ `templates/learn.html`
- ❌ `templates/classroom_home.html`
- ❌ `templates/teacher_v2.html`
- ❌ `templates/student.html`
- ❌ `templates/about.html`

These are now React components in `src/pages/`:
- ✅ `src/pages/Home.js` (index.html)
- ✅ `src/pages/Learn.js` (learn_new.html)
- ✅ `src/pages/Classroom.js` (classroom_home_v2.html)
- ✅ `src/pages/Teacher.js` (teacher.html)
- ✅ `src/pages/Student.js` (student_v2.html)

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, set a different port:
```bash
PORT=3001 npm run dev
```

### Build Issues
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### CSS Not Loading
Make sure CSS imports are at the top of your component:
```javascript
import '../styles/MyComponent.css';
```

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Test locally: `npm run dev`
3. ✅ Build: `npm run build`
4. ✅ Deploy: `npm run server`

## Integration with Backend

To connect React with your backend APIs:

1. Use `axios` or `fetch` for API calls
2. Create custom hooks in `src/hooks/`
3. Use React state for local state management
4. Add context/Redux later if needed

Example API call:
```javascript
import axios from 'axios';

const response = await axios.get('/api/endpoint');
```

---

For more information, see `REACT_CONVERSION.md`
