# 🍃 EcoTrack Dashboard

A polished React + TypeScript dashboard for tracking, analyzing, and reducing your digital carbon footprint. EcoTrack unites manual logging, extension tracking, authenticated user profiles, backend sync, and predictive analytics in a refined experience.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Usage Guide](#-usage-guide)
- [Carbon Calculation Engine](#-carbon-calculation-engine)
- [Architecture](#-architecture)
- [API & Sync](#-api--sync)
- [Build & Deployment](#-build--deployment)
- [Contributing](#-contributing)
- [Roadmap](#-roadmap)
- [License](#-license)

---

## 🌍 Overview

**EcoTrack-Dashboard** helps you understand the environmental impact of your digital activities. Every time you stream a video, join a video call, send an email, or browse the web, you contribute to global CO₂ emissions through data center energy consumption and network infrastructure.

This application:
- **Tracks** your digital activities with precise duration logging
- **Calculates** carbon emissions using scientifically-grounded formulas
- **Visualizes** your impact through interactive charts and statistics
- **Educates** by showing real-world equivalents (km driven, phones charged)
- **Empowers** you to make eco-conscious digital choices

### Why Digital Carbon Tracking Matters

Digital technologies account for a growing share of global greenhouse gas emissions. EcoTrack makes online carbon impact visible, contextualizes it with familiar equivalents, and empowers users to reduce wasteful digital behavior.

- Understand your personal digital footprint
- Identify the highest-impact activities
- Track your progress over time
- Improve decisions with data-driven insights

---

## ✨ Features

### 🎯 Core Application Capabilities

- **Authenticated experience**: Login / registration with backend token support
- **Manual activity logging**: Track streaming, calls, email, browsing, and more
- **Auto-tracked entries**: Sync extension-collected activity into your dashboard
- **Realtime carbon estimates**: Emissions are calculated instantly per entry
- **Dashboard analytics**: Monthly totals, scope breakdowns, goal progress, and top contributors
- **History search**: Find past activities, delete entries, and clear logs safely
- **Goal setting**: Set daily carbon budgets and view your goal progress
- **Responsive design**: Works across desktop, tablet, and mobile
- **Offline fallback**: LocalStorage backup when the API is temporarily unavailable

---

## 🛠 Tech Stack

- **React 19.2** — modern UI rendering
- **TypeScript 5.9** — strong type safety
- **Vite 7.2** — fast dev server and optimized builds
- **Recharts** — chart visualizations
- **Axios** — backend API communication
- **ESLint** — code quality enforcement

---

## 📁 Project Structure

- `src/`
  - `assets/Utility/carbonFngine.ts` — Carbon calculation engine
  - `components/` — React views and UI pieces
  - `context/EcoContext.tsx` — global application state and actions
  - `services/api.ts` — backend integration and auth
  - `services/activityServices.ts` — local persistence layer
  - `types/index.ts` — shared TypeScript models
  - `App.tsx` — main routing and dashboard composition
- `public/` — static assets
- `package.json` — scripts and dependencies
- `tsconfig.json` — TypeScript configuration
- `vite.config.ts` — Vite configuration

### Directory Overview

- `src/assets/Utility/`: carbon math and helpers
- `src/components/`: reusable and page-level UI components
- `src/context/`: React Context provider and hooks
- `src/services/`: API and persistence abstractions
- `src/types/`: shared interface definitions

---

## 🚀 Getting Started

### Prerequisites

Make sure you have:
- Node.js 18.x or later
- npm 9.x or later

### Setup

```bash
npm install
npm run dev
```

### Open the app

Visit `http://localhost:5173` in your browser.

---

## 📖 Usage Guide

### Dashboard workflow

- **Log activities** manually using the activity form.
- **Review daily and monthly totals** in the dashboard header.
- **Track progress** against your daily carbon budget.
- **Search and filter** history to find past entries.
- **Delete or clear** activity history as needed.

### View types

- **Dashboard**: summary metrics, charts, predictions, and recent usage.
- **History**: full activity list with search and delete.
- **Profile**: goal settings and account controls.

### Best practices

- Log each session with accurate duration.
- Use the history view to verify high-impact items.
- Adjust your daily goal if your usage pattern changes.
- Keep an eye on trends instead of one-time values.

---

## ⚙️ Carbon Calculation Engine

The core calculation engine in `src/assets/Utility/carbonFngine.ts` converts activity duration into kg CO₂e using proven digital emission factors.

### How it works

- Streaming, video calls, email, and browsing are mapped to energy and data transfer estimates.
- Each activity type uses a fixed conversion factor to calculate carbon output.
- Results are combined into totals, averages, and real-world equivalents.

### Design principles

- Conservative, industry-aligned estimates
- Stable math with predictable results
- Clear separation between activity input and carbon output
- Easy extension for new activity categories

### Real-world translations

The app also converts total carbon into intuitive comparisons such as:
- kilometers driven
- smartphone charges
- equivalent household energy use

### Future improvements

- Location-aware carbon intensity
- Device-specific energy profiles
- More granular activity models
- Direct comparison to personal sustainability goals

### Accuracy Considerations

**Strengths:**
- Industry-standard conversion rates
- Scientifically-grounded assumptions
- Conservative estimates (realistic, not exaggerated)

**Limitations:**
- Regional electricity grid variations not accounted for
- Device-specific energy consumption differences
- Network infrastructure efficiency variations
- Time-of-day renewable energy availability

**Future Improvements:**
- Geographic location-based calculations
- Device-specific energy profiles
- Real-time electricity carbon intensity
- Renewable energy offset calculations

---

## 🧩 Components Documentation

### Core Components

#### 1. **App.tsx**
**Purpose:** Main application component and view router

**Responsibilities:**
- View state management (dashboard, history, community)
- Layout structure
- Component composition
- Theme wrapper

**Key State:**
```typescript
const [currentView, setCurrentView] = useState<'dashboard' | 'history' | 'community'>('dashboard');
```

**Props:** None (root component)

---

#### 2. **Header.tsx**
**Purpose:** Navigation and branding

**Features:**
- Logo display (🍃 EcoTrack)
- Navigation buttons with active state
- Theme toggle (light/dark)
- Profile avatar placeholder
- Sticky positioning on scroll

**Props:**
```typescript
interface HeaderProps {
  currentView: 'dashboard' | 'history' | 'community';
  setCurrentView: (view: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}
```

**Styling:**
- Gradient background with glass morphism
- Box shadow for depth
- Responsive flexbox layout
- Smooth transitions on interactions

---

#### 3. **ImpactHero.tsx**
**Purpose:** Display total carbon impact with real-world equivalents

**Features:**
- Large CO₂ display with gradient styling
- Kilometers driven calculation
- Smartphones charged calculation
- Animated transitions on value changes

**Props:**
```typescript
interface ImpactHeroProps {
  totalCarbon: number; // Total CO₂ in kg
}
```

**Calculations:**
```typescript
const kmDriven = (totalCarbon * 5).toFixed(1);
const phonesCharged = (totalCarbon * 120).toFixed(0);
```

**Styling:**
- Gradient card background
- Large typography for emphasis
- Icon-based visual cues
- Responsive font sizes

---

#### 4. **StateCard.tsx**
**Purpose:** Reusable statistics card component

**Features:**
- Label and value display
- Custom icon support
- Hover effects
- Consistent styling across all stats

**Props:**
```typescript
interface StateCardProps {
  label: string;    // Card title (e.g., "Activities Logged")
  value: string;    // Displayed value (e.g., "15")
  icon?: string;    // Optional emoji icon
}
```

**Usage Example:**
```tsx
<StateCard
  label="Activities Logged"
  value={activities.length.toString()}
  icon="📊"
/>
```

**Styling:**
- Card base styling with hover lift
- Icon and text alignment
- Responsive padding
- Shadow depth on hover

---

#### 5. **LogActivityForm.tsx**
**Purpose:** Form for logging new activities

**Features:**
- Activity type selection dropdown
- Duration input (minutes)
- Form validation
- Submit handler with context integration

**Props:**
```typescript
// Uses EcoContext via useEco hook
// No direct props needed
```

**Form State:**
```typescript
const [type, setType] = useState<string>('Streaming');
const [duration, setDuration] = useState<number>(0);
```

**Validation:**
- Duration must be > 0
- Type must be selected
- Empty state handling

**Submission Flow:**
1. User fills form
2. Clicks "Log Activity"
3. Calls `addActivity(type, duration)` from context
4. Form resets to default values
5. UI updates automatically

**Styling:**
- Gradient card background
- Form input styling with focus states
- Button with hover effects
- Responsive layout

---

#### 6. **EmissionsCharts.tsx**
**Purpose:** Pie chart visualization of emissions by type

**Features:**
- Recharts PieChart component
- Donut style with inner radius
- Color-coded segments
- Interactive tooltips
- Legend display

**Props:**
```typescript
interface EmissionsChartsProps {
  activities: Activity[]; // Array of all activities
}
```

**Data Processing:**
```typescript
// Aggregates carbon by activity type
const data = [
  { name: 'Streaming', value: streamingTotal, fill: '#14b8a6' },
  { name: 'Video Call', value: videoCallTotal, fill: '#3b82f6' },
  { name: 'Email', value: emailTotal, fill: '#f59e0b' },
  { name: 'Browsing', value: browsingTotal, fill: '#ef4444' }
];
```

**Chart Configuration:**
- Outer radius: 80
- Inner radius: 50 (donut effect)
- Label display with percentages
- Responsive sizing

**Empty State:**
Displays message when no activities logged

---

#### 7. **ActivityTable.tsx**
**Purpose:** Tabular display of logged activities

**Features:**
- Type with emoji icons
- Duration in minutes
- Carbon emissions display
- Reverse chronological order (newest first)
- Row hover effects

**Props:**
```typescript
interface ActivityTableProps {
  activities: Activity[];  // Activities to display
  limit?: number;          // Optional limit (for dashboard)
}
```

**Usage:**
```tsx
// Dashboard: last 5 activities
<ActivityTable activities={activities} limit={5} />

// History: all activities
<ActivityTable activities={activities} />
```

**Icon Mapping:**
- Streaming: 📺
- Video Call: 📞
- Email: 📧
- Browsing: 🌐

**Empty State:**
Displays "No activities logged yet" message

**Styling:**
- Table with hover row effects
- Sticky table header
- Alternating row colors (implicit via hover)
- Responsive scrolling for overflow

---

#### 8. **HistoryPage.tsx**
**Purpose:** Complete activity history view

**Features:**
- Statistics summary (total entries, total emissions)
- Full activity table
- Clear history button with confirmation
- Return to dashboard navigation

**Props:**
```typescript
// Uses EcoContext via useEco hook
// No direct props needed
```

**Key Actions:**
```typescript
const handleClearHistory = () => {
  if (confirm('Are you sure you want to clear all activity history?')) {
    clearActivities();
  }
};
```

**Layout:**
- Grid layout for statistics cards
- Full-width activity table
- Danger-styled clear button
- Responsive spacing

---

### Component Hierarchy

```
App
├── Header
│   └── Navigation & Theme Controls
│
├── Dashboard View
│   ├── ImpactHero
│   ├── Time Range Controls
│   ├── Stats Grid
│   │   └── StateCard × 4
│   ├── Dashboard Grid
│   │   ├── LogActivityForm
│   │   └── EmissionsCharts
│   └── ActivityTable (limit: 5)
│
├── History View
│   └── HistoryPage
│       ├── Stats Grid
│       │   └── StateCard × 2
│       ├── Clear Button
│       └── ActivityTable (all)
│
└── Community View
    └── Placeholder
```

---

## 🔄 State Management

The app uses React Context to keep state centralized and predictable.

- `src/context/EcoContext.tsx` stores user data, activities, goals, and UI state
- `useEco()` exposes actions like `addActivity`, `deleteActivity`, `clearActivities`, `login`, `register`, and `logout`
- LocalStorage is used for offline resilience and theme persistence
- Activity syncing is designed to fall back gracefully when the API is unavailable

## 🎨 Styling & Theming

The UI is styled with component-specific CSS and CSS variables for theming.

- Light and dark modes are controlled via a theme toggle
- Responsive layout adapts to mobile, tablet, and desktop
- Reusable card and button styles support consistent design
- Accessibility improvements are built in with contrast and reduced-motion support

## 🚀 Build & Deployment

### Development Environment

**Start Development Server:**
```bash
npm run dev
```

**Features:**
- Hot Module Replacement (HMR) for instant updates
- Fast refresh for React components
- Source maps for debugging
- TypeScript type checking
- ESLint warnings in console

**Dev Server Configuration:**
- **Port:** 5173 (Vite default)
- **Host:** localhost
- **Protocol:** HTTP

**Expose to Network:**
```bash
npm run dev -- --host
# Access from mobile: http://192.168.x.x:5173
```

### Production Build

#### Step 1: Type Check & Build
```bash
npm run build
```

**Build Process:**
1. **TypeScript Compilation** (`tsc -b`):
   - Type checks all .ts and .tsx files
   - Validates type definitions
   - No code emission (Vite handles transpilation)
   - Fails build if type errors exist

2. **Vite Bundling** (`vite build`):
   - Transpiles TypeScript to JavaScript
   - Bundles all modules
   - Minifies code (Terser)
   - Optimizes assets
   - Generates source maps
   - Code splitting for optimal loading

**Build Output:**
```
dist/
├── assets/
│   ├── index-[hash].js       # Main bundle (minified)
│   ├── index-[hash].css      # Extracted styles (minified)
│   └── vite.svg              # Static assets
└── index.html                # Entry HTML with injected bundles
```

**Bundle Size Estimates:**
- JavaScript: ~150-200 KB (gzipped: ~50-70 KB)
- CSS: ~20-30 KB (gzipped: ~5-10 KB)
- Total: ~170-230 KB (gzipped: ~55-80 KB)

#### Step 2: Preview Build Locally
```bash
npm run preview
```

**Preview Server:**
- Serves production build from `/dist`
- Tests build in production-like environment
- Port: 4173 (Vite default)
- Use to verify before deploying

### Linting

**Run ESLint:**
```bash
npm run lint
```

**Checks:**
- Code quality issues
- React Hooks rules
- TypeScript best practices
- Unused variables
- Missing dependencies

**Auto-fix:**
```bash
npm run lint -- --fix
```

### Deployment Options

#### Option 1: Vercel (Recommended)

**Steps:**
1. Push code to GitHub
2. Connect repository to Vercel
3. Configure build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy automatically on push

**Vercel CLI:**
```bash
npm i -g vercel
vercel login
vercel
```

**Custom Domain:**
- Add domain in Vercel dashboard
- Configure DNS records
- Automatic HTTPS via Let's Encrypt

**Features:**
- Automatic deployments on git push
- Preview deployments for PRs
- Edge network (CDN)
- Analytics included

#### Option 2: Netlify

**Steps:**
1. Push code to GitHub
2. Connect repository to Netlify
3. Configure build settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. Deploy

**Netlify CLI:**
```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod
```

**Features:**
- Continuous deployment
- Form handling (if needed in future)
- Serverless functions support
- Split testing

#### Option 3: GitHub Pages

**Steps:**
1. Add to `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/EcoTrack-Dashboard/',  // Repository name
  // ... rest of config
});
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add deploy script to `package.json`:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

4. Deploy:
```bash
npm run deploy
```

**Access:** `https://yourusername.github.io/EcoTrack-Dashboard/`

#### Option 4: Traditional Web Server

**Deploy to Nginx/Apache:**
1. Build the project:
```bash
npm run build
```

2. Copy `dist/` contents to web server:
```bash
scp -r dist/* user@server:/var/www/html/
```

3. Configure server for SPA routing:

**Nginx:**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

**Apache (.htaccess):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

#### Option 5: Docker

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Build & Run:**
```bash
docker build -t ecotrack-dashboard .
docker run -p 80:80 ecotrack-dashboard
```

### Environment Variables

**Vite Environment Variables:**
Create `.env.production`:
```env
VITE_API_URL=https://api.example.com
VITE_APP_VERSION=1.0.0
```

**Access in code:**
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

**Note:** All variables must be prefixed with `VITE_` to be exposed to client

### Performance Optimization

**Built-in Optimizations:**
- Code splitting (Vite automatic)
- Tree shaking (unused code removal)
- Minification (Terser for JS, cssnano for CSS)
- Asset compression (gzip/brotli)

**Additional Optimizations:**
1. **Enable Brotli Compression:**
   - Configure web server for brotli
   - 20-30% better compression than gzip

2. **CDN Integration:**
   - Serve static assets via CDN
   - Reduce latency globally

3. **Caching Headers:**
```nginx
# Nginx example
location /assets/ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
```

4. **Lazy Loading:**
   - Components can be lazy-loaded with React.lazy()
   - Example for future Community page:
```typescript
const Community = React.lazy(() => import('./components/Community'));
```

### Build Troubleshooting

**Issue: TypeScript errors during build**
```bash
# Check specific errors
npx tsc --noEmit

# Fix common issues
npm run lint -- --fix
```

**Issue: Out of memory**
```bash
# Increase Node.js memory
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

**Issue: Slow build times**
- Check for large dependencies
- Use `npm run build -- --debug` to identify bottlenecks
- Consider upgrading to faster machine or CI

---

## 🔧 Development Workflow

### Daily Development

#### 1. Start Your Development Session
```bash
# Pull latest changes
git pull origin main

# Install any new dependencies
npm install

# Start dev server
npm run dev
```

#### 2. Make Changes
- Edit files in `src/`
- Save file to trigger HMR
- Check browser for instant updates
- Monitor terminal for errors

#### 3. Check Code Quality
```bash
# Run linter
npm run lint

# Auto-fix issues
npm run lint -- --fix
```

#### 4. Test Your Changes
- Test all affected features manually
- Check both light and dark themes
- Test responsive design (mobile, tablet, desktop)
- Verify localStorage persistence

#### 5. Commit Changes
```bash
# Stage files
git add .

# Commit with descriptive message
git commit -m "feat: add export functionality to activity history"

# Push to remote
git push origin your-branch
```

### Git Workflow

**Branch Strategy:**
```bash
# Create feature branch
git checkout -b feature/export-csv

# Make changes and commit
git add .
git commit -m "feat: implement CSV export"

# Push branch
git push origin feature/export-csv

# Create Pull Request on GitHub
```

**Commit Message Convention:**
- `feat:` New feature
- `fix:` Bug fix
- `refactor:` Code restructuring
- `style:` Formatting changes
- `docs:` Documentation updates
- `test:` Test additions/modifications
- `chore:` Build/config changes

**Example:**
```bash
git commit -m "feat: add time range filtering to dashboard"
git commit -m "fix: correct carbon calculation for email activities"
git commit -m "refactor: extract chart logic into custom hook"
```

### Code Style Guidelines

#### TypeScript
```typescript
// ✅ Good: Explicit types
interface Props {
  activities: Activity[];
  onUpdate: (id: number) => void;
}

// ❌ Bad: Implicit any
function updateActivity(activity) {
  // ...
}

// ✅ Good: Descriptive names
const calculateTotalCarbon = (activities: Activity[]): number => {
  return activities.reduce((sum, a) => sum + a.carbonProduced, 0);
};

// ❌ Bad: Unclear names
const calc = (arr) => arr.reduce((s, a) => s + a.c, 0);
```

#### React Components
```typescript
// ✅ Good: Functional component with props interface
interface CardProps {
  title: string;
  value: number;
}

const Card: React.FC<CardProps> = ({ title, value }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
};

// ❌ Bad: No types
const Card = ({ title, value }) => {
  return <div>{title}: {value}</div>;
};
```

#### CSS
```css
/* ✅ Good: BEM-like naming */
.activity-table__row--hover {
  background: var(--bg-hover);
}

/* ✅ Good: CSS variables */
.card {
  background: var(--bg-card);
  border-radius: var(--border-radius);
}

/* ❌ Bad: Magic numbers */
.card {
  background: #ffffff;
  border-radius: 12px;
}
```

### Testing Checklist

Before committing:
- [ ] Code runs without errors (`npm run dev`)
- [ ] TypeScript compiles (`npm run build`)
- [ ] ESLint passes (`npm run lint`)
- [ ] All features work as expected
- [ ] Responsive design works on mobile
- [ ] Light and dark themes both look good
- [ ] localStorage persists correctly
- [ ] No console errors in browser

### Common Development Tasks

#### Adding a New Activity Type

1. **Update Types:**
```typescript
// src/types/index.ts
type ActivityType = 'Streaming' | 'Video Call' | 'Email' | 'Browsing' | 'Gaming'; // Add 'Gaming'
```

2. **Update Carbon Engine:**
```typescript
// src/assets/Utility/carbonFngine.ts
export const calculateCarbon = (type: string, duration: number): number => {
  // ... existing cases
  case 'Gaming':
    return (duration / 60) * 0.5 * CO2_PER_GB; // Example formula
};
```

3. **Update Form:**
```typescript
// src/components/LogActivityForm.tsx
<select value={type} onChange={(e) => setType(e.target.value)}>
  {/* ... existing options */}
  <option value="Gaming">Gaming</option>
</select>
```

4. **Update Icon Mapping:**
```typescript
// src/components/ActivityTable.tsx
const getIcon = (type: string): string => {
  // ... existing cases
  case 'Gaming': return '🎮';
};
```

5. **Update Chart Colors:**
```typescript
// src/components/EmissionsCharts.tsx
const COLORS = {
  // ... existing colors
  Gaming: '#8b5cf6' // Purple
};
```

#### Adding a New Statistic Card

```typescript
// In App.tsx or Dashboard component
const newStat = activities.length > 0
  ? calculateNewStatistic(activities)
  : 'N/A';

<StateCard
  label="New Statistic"
  value={newStat}
  icon="🔥"
/>
```

#### Modifying Carbon Calculations

```typescript
// src/assets/Utility/carbonFngine.ts
const CO2_PER_GB = 0.06; // Adjust based on new research

// Update specific calculation
case 'Streaming':
  const dataUsage = 4; // Changed from 3 GB/hour to 4 GB/hour (4K streaming)
  return (duration / 60) * dataUsage * CO2_PER_GB;
```

### Debugging Tips

#### React DevTools
Install React DevTools browser extension:
- Inspect component props and state
- View component hierarchy
- Profile rendering performance

#### Common Issues

**Issue: Changes not reflecting in browser**
- Solution: Check HMR is working (look for [vite] message in console)
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

**Issue: TypeScript errors**
- Check `tsconfig.json` settings
- Ensure all types are properly defined
- Run `npx tsc --noEmit` for detailed errors

**Issue: localStorage not saving**
- Check browser console for errors
- Verify localStorage is available (some browsers block in private mode)
- Check useEffect dependencies

**Issue: Chart not rendering**
- Verify data structure matches Recharts expected format
- Check console for Recharts warnings
- Ensure data array is not empty

---

## 🔌 API Integration (Future)

### Current Architecture

The application currently uses **localStorage** for client-side persistence. However, it's architected to easily integrate with a backend API.

### Service Layer Abstraction

**Location:** `src/services/activityServices.ts`

**Current Implementation:**
```typescript
export const activityService = {
  getAll: (): Activity[] => {
    const stored = localStorage.getItem('eco-activities');
    return stored ? JSON.parse(stored) : [];
  },

  saveAll: (activities: Activity[]): void => {
    localStorage.setItem('eco-activities', JSON.stringify(activities));
  }
};
```

### Future API Integration

#### Step 1: Create API Service

**New file:** `src/services/api.ts`
```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const api = {
  // Get all activities
  getActivities: async (): Promise<Activity[]> => {
    const response = await fetch(`${API_URL}/activities`, {
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`
      }
    });
    if (!response.ok) throw new Error('Failed to fetch activities');
    return response.json();
  },

  // Create activity
  createActivity: async (activity: Omit<Activity, 'id'>): Promise<Activity> => {
    const response = await fetch(`${API_URL}/activities`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify(activity)
    });
    if (!response.ok) throw new Error('Failed to create activity');
    return response.json();
  },

  // Delete all activities
  deleteAllActivities: async (): Promise<void> => {
    const response = await fetch(`${API_URL}/activities`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`
      }
    });
    if (!response.ok) throw new Error('Failed to delete activities');
  }
};
```

#### Step 2: Update Context

**Modify:** `src/context/EcoContext.tsx`
```typescript
export const EcoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load from API on mount
  useEffect(() => {
    const loadActivities = async () => {
      try {
        setLoading(true);
        const data = await api.getActivities();
        setActivities(data);
      } catch (err) {
        setError(err.message);
        console.error('Failed to load activities:', err);
      } finally {
        setLoading(false);
      }
    };
    loadActivities();
  }, []);

  // Add activity (with API call)
  const addActivity = async (type: string, duration: number) => {
    try {
      const carbonProduced = calculateCarbon(type, duration);
      const newActivity = await api.createActivity({
        type,
        duration,
        carbonProduced
      });
      setActivities(prev => [...prev, newActivity]);
    } catch (err) {
      setError(err.message);
      console.error('Failed to add activity:', err);
    }
  };

  // Clear activities (with API call)
  const clearActivities = async () => {
    try {
      await api.deleteAllActivities();
      setActivities([]);
    } catch (err) {
      setError(err.message);
      console.error('Failed to clear activities:', err);
    }
  };

  // ... rest of implementation
};
```

#### Step 3: Add Loading States

**Update components to handle loading:**
```typescript
const { activities, loading, error } = useEco();

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage message={error} />;

return (
  <ActivityTable activities={activities} />
);
```

### Recommended Backend Stack

#### Option 1: Node.js + Express + MongoDB
```bash
# Backend structure
backend/
├── src/
│   ├── models/
│   │   └── Activity.ts        # MongoDB schema
│   ├── routes/
│   │   └── activities.ts      # API routes
│   ├── middleware/
│   │   └── auth.ts            # JWT authentication
│   └── server.ts              # Express app
```

**Example Express Route:**
```typescript
// routes/activities.ts
router.get('/activities', authenticateToken, async (req, res) => {
  const activities = await Activity.find({ userId: req.user.id });
  res.json(activities);
});

router.post('/activities', authenticateToken, async (req, res) => {
  const activity = new Activity({
    ...req.body,
    userId: req.user.id
  });
  await activity.save();
  res.status(201).json(activity);
});
```

#### Option 2: Serverless (Vercel Functions)
```bash
# Project structure
api/
├── activities/
│   ├── index.ts               # GET /api/activities
│   └── [id].ts                # GET/DELETE /api/activities/:id
└── activities.ts              # POST /api/activities
```

**Example Vercel Function:**
```typescript
// api/activities.ts
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method === 'GET') {
    // Fetch from database
    const activities = await db.activities.findMany();
    return res.json(activities);
  }

  if (req.method === 'POST') {
    // Create activity
    const activity = await db.activities.create({
      data: req.body
    });
    return res.status(201).json(activity);
  }
}
```

#### Option 3: Firebase
```typescript
// src/services/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs } from 'firebase/firestore';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const firebaseService = {
  getActivities: async (userId: string): Promise<Activity[]> => {
    const querySnapshot = await getDocs(
      collection(db, 'users', userId, 'activities')
    );
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  addActivity: async (userId: string, activity: Activity): Promise<void> => {
    await addDoc(collection(db, 'users', userId, 'activities'), activity);
  }
};
```

### Authentication Integration

**Future Auth Flow:**
1. User signs up/logs in
2. JWT token stored in localStorage
3. Token included in API requests
4. Backend validates token and associates data with user

**Example Auth Context:**
```typescript
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (email: string, password: string) => Promise<void>;
}
```

### Data Sync Strategy

**Hybrid Approach (Offline-First):**
1. Store data in localStorage immediately (optimistic update)
2. Sync with API in background
3. Handle conflicts on reconnection
4. Queue failed requests for retry

```typescript
const addActivity = async (type: string, duration: number) => {
  // Optimistic update
  const tempActivity = { id: Date.now(), type, duration, carbonProduced };
  setActivities(prev => [...prev, tempActivity]);

  try {
    // Sync with API
    const savedActivity = await api.createActivity(tempActivity);
    setActivities(prev =>
      prev.map(a => a.id === tempActivity.id ? savedActivity : a)
    );
  } catch (err) {
    // Revert on failure
    setActivities(prev => prev.filter(a => a.id !== tempActivity.id));
    throw err;
  }
};
```

---

## 🤝 Contributing

We welcome contributions! Follow these guidelines to contribute effectively.

### Getting Started

1. **Fork the repository**
2. **Clone your fork:**
   ```bash
   git clone https://github.com/yourusername/EcoTrack-Dashboard.git
   cd EcoTrack-Dashboard
   ```
3. **Add upstream remote:**
   ```bash
   git remote add upstream https://github.com/original/EcoTrack-Dashboard.git
   ```
4. **Install dependencies:**
   ```bash
   npm install
   ```

### Making Changes

1. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes:**
   - Follow existing code style
   - Write meaningful commit messages
   - Test your changes thoroughly

3. **Keep your fork updated:**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

4. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request:**
   - Go to GitHub and create PR
   - Describe your changes in detail
   - Reference any related issues

### Contribution Guidelines

#### Code Style
- Use TypeScript for all new code
- Follow existing naming conventions
- Add comments for complex logic
- Keep functions small and focused

#### Commit Messages
Follow conventional commits:
```
type(scope): subject

body

footer
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Tests
- `chore`: Build/config

**Example:**
```
feat(charts): add bar chart visualization

- Implement bar chart component using Recharts
- Add toggle between pie and bar chart
- Update dashboard layout to accommodate new chart

Closes #42
```

#### Pull Request Checklist
- [ ] Code follows project style
- [ ] TypeScript compiles without errors
- [ ] ESLint passes
- [ ] Manual testing completed
- [ ] Documentation updated (if needed)
- [ ] No console errors
- [ ] Responsive design maintained

### Areas for Contribution

#### High Priority
- [ ] User authentication system
- [ ] Backend API integration
- [ ] Export data (CSV, PDF)
- [ ] Data visualization enhancements
- [ ] Unit tests

#### Medium Priority
- [ ] Activity editing functionality
- [ ] Custom activity types
- [ ] Goal setting and tracking
- [ ] Comparison with averages
- [ ] Social features (Community page)

#### Low Priority
- [ ] Animations and transitions
- [ ] Accessibility improvements
- [ ] Internationalization (i18n)
- [ ] PWA features
- [ ] Browser extension

### Bug Reports

**Template:**
```markdown
**Bug Description:**
Clear description of the bug

**Steps to Reproduce:**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens

**Environment:**
- Browser: [e.g., Chrome 120]
- OS: [e.g., Windows 11]
- Version: [e.g., 1.0.0]

**Screenshots:**
If applicable
```

### Feature Requests

**Template:**
```markdown
**Feature Description:**
Clear description of the feature

**Use Case:**
Why is this feature needed?

**Proposed Solution:**
How should it work?

**Alternatives:**
Other ways to solve the problem

**Additional Context:**
Any other information
```

---

## 🗺 Roadmap

### Version 1.0 (Current)
- [x] Activity logging (CRUD)
- [x] Carbon calculation engine
- [x] Dashboard with statistics
- [x] Pie chart visualization
- [x] Activity history
- [x] Light/Dark theme
- [x] LocalStorage persistence
- [x] Responsive design

### Version 1.1 (Next Release)
- [ ] User authentication
- [ ] Backend API integration
- [ ] Activity editing
- [ ] Data export (CSV)
- [ ] Unit tests (Jest + React Testing Library)
- [ ] Improved error handling
- [ ] Loading states

### Version 1.2
- [ ] Bar chart visualization
- [ ] Time-series graph (daily/weekly trends)
- [ ] Goal setting and tracking
- [ ] Achievements/badges system
- [ ] Comparison with global averages
- [ ] Activity categories customization

### Version 2.0
- [ ] Social features (Community page)
- [ ] User profiles
- [ ] Leaderboards
- [ ] Share achievements
- [ ] Activity challenges
- [ ] Multi-user support

### Version 2.1
- [ ] Mobile app (React Native)
- [ ] Browser extension
- [ ] Email reminders
- [ ] Weekly/monthly reports
- [ ] API for third-party integrations
- [ ] Webhooks

### Future Considerations
- [ ] AI-powered insights
- [ ] Carbon offset recommendations
- [ ] Integration with smart home devices
- [ ] Gamification elements
- [ ] Corporate dashboard
- [ ] Offset purchase integration

---

## 📄 License

**MIT License**

Copyright (c) 2026 EcoTrack-Dashboard Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## 📞 Contact & Support

### Maintainers
- **Project Lead:** [Your Name]
- **Email:** your.email@example.com
- **GitHub:** [@yourusername](https://github.com/yourusername)

### Community
- **Issues:** [GitHub Issues](https://github.com/yourusername/EcoTrack-Dashboard/issues)
- **Discussions:** [GitHub Discussions](https://github.com/yourusername/EcoTrack-Dashboard/discussions)
- **Discord:** [Join our server](#) *(Coming soon)*

### Resources
- **Documentation:** This README
- **Changelog:** [CHANGELOG.md](#) *(Coming soon)*
- **Contributing Guide:** See [Contributing](#-contributing) section
- **Code of Conduct:** [CODE_OF_CONDUCT.md](#) *(Coming soon)*

---

## 🙏 Acknowledgments

### Inspiration
- Carbon footprint research by [The Shift Project](https://theshiftproject.org/)
- Digital carbon calculators and climate tech initiatives
- Open-source community

### Technologies
- [React](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite](https://vitejs.dev/) - Build tool
- [Recharts](https://recharts.org/) - Charting library

### Data Sources
- [International Energy Agency (IEA)](https://www.iea.org/)
- [Carbon Trust](https://www.carbontrust.com/)
- [Global e-Sustainability Initiative (GeSI)](https://gesi.org/)

---

## 📚 Additional Documentation

### Project History

**Development Timeline:**
- **Week 1:** Initial dashboard setup, basic UI components
- **Increment 1:** CRUD operations, carbon calculation engine
- **Increment 2:** Charts and activity display implementation
- **Increment 3:** Logic/architecture improvements, history page
- **Current:** Feature-complete v1.0, ready for deployment

### Technical Decisions

**Why React Context over Redux?**
- Simpler for application scope
- Less boilerplate code
- Built-in React feature (no external dependency)
- Sufficient for current state complexity
- Easy to migrate to Redux if needed

**Why Vite over Create React App?**
- Faster development server (5-10x)
- Better HMR (instant updates)
- Modern build tooling
- Smaller bundle sizes
- Better TypeScript support

**Why LocalStorage over IndexedDB?**
- Simpler API
- Sufficient for current data size
- Synchronous operations (easier to reason about)
- Universal browser support
- Easy to migrate to IndexedDB if needed

**Why Recharts over Chart.js?**
- React-first (declarative API)
- Better TypeScript support
- Composable components
- Smaller bundle size for our use case
- Beautiful defaults

### Performance Metrics

**Lighthouse Scores (Target):**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

**Load Times (Target):**
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Total Bundle Size: < 250 KB (uncompressed)

---

## 🎓 Learning Resources

### For Beginners
- [React Official Tutorial](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [MDN Web Docs](https://developer.mozilla.org/)

### For Advanced Topics
- [React Context Patterns](https://kentcdodds.com/blog/how-to-use-react-context-effectively)
- [TypeScript Best Practices](https://typescript-tv.com/)
- [Vite Guide](https://vitejs.dev/guide/)

### Carbon Footprint Research
- [The Shift Project - Digital Impact](https://theshiftproject.org/en/carbonalyser-browser-extension/)
- [Website Carbon Calculator](https://www.websitecarbon.com/)
- [Green Web Foundation](https://www.thegreenwebfoundation.org/)

---

**Built with 💚 for a sustainable digital future**

*EcoTrack-Dashboard - Track your digital carbon footprint, one activity at a time.*

---

**Version:** 1.0.0
**Last Updated:** January 26, 2026
**Status:** Production Ready
