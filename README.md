# 🍃 EcoTrack-Dashboard

> A modern, feature-rich React application for tracking and visualizing your digital carbon footprint. Monitor your online activities, understand their environmental impact, and make informed decisions to reduce your digital CO₂ emissions.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Live Demo](#-live-demo)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Usage Guide](#-usage-guide)
- [Carbon Calculation Engine](#-carbon-calculation-engine)
- [Components Documentation](#-components-documentation)
- [State Management](#-state-management)
- [Styling & Theming](#-styling--theming)
- [Build & Deployment](#-build--deployment)
- [Development Workflow](#-development-workflow)
- [API Integration (Future)](#-api-integration-future)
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

Digital technologies account for approximately **4% of global greenhouse gas emissions**, comparable to the aviation industry. With increasing internet usage, this percentage is expected to double by 2025. EcoTrack helps you:

- Understand your digital footprint
- Identify high-impact activities
- Track improvements over time
- Make data-driven decisions to reduce emissions

---

## ✨ Features

### 🎯 Core Features

#### 1. **Activity Logging (CRUD Operations)**
- **Create**: Log new activities with type selection and duration input
- **Read**: View activities in multiple formats (table, chart, history)
- **Update**: *Immutable design - activities are permanent records*
- **Delete**: Clear entire activity history with confirmation

**Supported Activity Types:**
- 📺 **Streaming** (Netflix, YouTube, etc.)
- 📞 **Video Calls** (Zoom, Teams, Meet)
- 📧 **Email** (Sending/Reading)
- 🌐 **Browsing** (Web surfing)

#### 2. **Carbon Calculation Engine**
Scientifically-grounded carbon emissions calculator:
- Real-time CO₂ computation based on activity type and duration
- Industry-standard conversion rates (0.06 kg CO₂/GB data transfer)
- Activity-specific algorithms accounting for data intensity
- Precise calculations down to gram-level accuracy

#### 3. **Dashboard Analytics**
Comprehensive statistics at a glance:
- **Total Carbon Impact**: Lifetime emissions in kg CO₂
- **Activities Logged**: Total number of tracked entries
- **Highest Impact**: Activity type producing most carbon
- **Daily Average**: Estimated daily carbon production
- **Most Frequent**: Your most common digital activity

#### 4. **Interactive Visualizations**
- **Pie Chart**: Emissions breakdown by activity type
- **Donut Style**: Modern design with color-coded segments
- **Interactive Tooltips**: Hover for detailed information
- **Responsive Charts**: Adapts to screen size
- **Legend Display**: Clear category identification

#### 5. **Real-World Impact Translation**
Understand your footprint through tangible equivalents:
- **🚗 Kilometers Driven**: Carbon = distance in average car (5 km per kg CO₂)
- **📱 Phones Charged**: Carbon = smartphone charges (120 charges per kg CO₂)

#### 6. **Time Range Filtering**
Analyze your impact over different periods:
- Last 7 days
- Last 30 days
- Last 6 months
- Last 12 months

#### 7. **Activity History**
Complete historical view with:
- All logged activities in chronological order
- Total entries count
- Total emissions summary
- Clear history functionality
- Persistent storage using localStorage

#### 8. **Light/Dark Theme**
- Toggle between light and dark modes
- Theme preference persists across sessions
- Smooth transitions with CSS animations
- Optimized for readability in both modes

#### 9. **Responsive Design**
- Mobile-first approach
- Tablet and desktop optimized
- Flexible grid layouts
- Touch-friendly interface

---

## 🎬 Live Demo

*This section will contain deployment link once deployed to Vercel/Netlify*

**Local Demo:**
```bash
npm run dev
# Open http://localhost:5173
```

---

## 🛠 Tech Stack

### Frontend Framework
- **React 19.2.0** - Latest React with concurrent features
- **TypeScript 5.9.3** - Type-safe JavaScript with strict mode
- **Vite 7.2.4** - Lightning-fast build tool and dev server

### Libraries & Tools
- **Recharts 3.7.0** - Declarative charting library
- **React DOM 19.2.0** - React rendering for web
- **ESLint 9.39.1** - Code quality and consistency

### Development Tools
- **TypeScript ESLint** - TypeScript linting support
- **Vite Plugin React** - React Fast Refresh support
- **CSS3 Custom Properties** - Dynamic theming system

### Data Persistence
- **LocalStorage API** - Browser-based client-side storage
- **JSON Serialization** - Structured data storage

### Build & Deploy
- **Vite Build System** - Optimized production bundles
- **TypeScript Compiler** - Type checking and validation
- **Static Site Ready** - Deploy anywhere (Vercel, Netlify, etc.)

---

## 📁 Project Structure

```
EcoTrack-Dashboard/
│
├── public/                          # Static assets
│   └── vite.svg                     # Vite logo
│
├── src/                             # Source code
│   ├── assets/                      # Asset files
│   │   └── Utility/
│   │       └── carbonFngine.ts      # Carbon calculation engine
│   │
│   ├── components/                  # React components
│   │   ├── ActivityTable.tsx        # Activity list display
│   │   ├── ActivityTable.css
│   │   ├── EmissionsCharts.tsx      # Pie chart visualization
│   │   ├── Header.tsx               # Navigation header
│   │   ├── Header.css
│   │   ├── HistoryPage.tsx          # Complete history view
│   │   ├── ImpactHero.tsx           # Hero section with metrics
│   │   ├── ImpactHero.css
│   │   ├── LogActivityForm.tsx      # Activity logging form
│   │   ├── LogActivityForm.css
│   │   ├── StateCard.tsx            # Statistics card component
│   │   └── StateCard.css
│   │
│   ├── context/                     # State management
│   │   └── EcoContext.tsx           # Global application state
│   │
│   ├── services/                    # Business logic
│   │   └── activityServices.ts      # LocalStorage persistence
│   │
│   ├── types/                       # TypeScript definitions
│   │   └── index.ts                 # Type interfaces
│   │
│   ├── App.tsx                      # Main application component
│   ├── App.css                      # Global app styles
│   ├── index.css                    # CSS variables & reset
│   └── main.tsx                     # React entry point
│
├── dist/                            # Production build output
├── node_modules/                    # Dependencies
│
├── index.html                       # HTML entry point
├── package.json                     # Project metadata & scripts
├── package-lock.json                # Dependency lock file
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript root config
├── tsconfig.app.json                # TypeScript app config
├── tsconfig.node.json               # TypeScript node config
├── eslint.config.js                 # ESLint configuration
├── .gitignore                       # Git ignore patterns
└── README.md                        # This file
```

### Directory Explanations

#### `src/assets/Utility/`
Contains the core carbon calculation engine. This module:
- Defines CO₂ conversion constants
- Implements activity-specific calculation algorithms
- Provides real-world impact translations
- Exports pure functions for predictable calculations

#### `src/components/`
All React UI components with their associated CSS:
- **Presentational Components**: Pure components for UI rendering
- **Container Components**: Components with business logic
- **Co-located Styles**: CSS files alongside components for maintainability

#### `src/context/`
Global state management using React Context API:
- Centralized activity storage
- CRUD operation methods
- Automatic localStorage synchronization
- Type-safe context hooks

#### `src/services/`
Service layer for data operations:
- LocalStorage abstraction
- Data serialization/deserialization
- Future API integration preparation

#### `src/types/`
TypeScript type definitions:
- Interface definitions for activities
- Context type definitions
- Shared types across the application

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher (comes with Node.js)
- **Git**: For cloning the repository

Check your versions:
```bash
node --version  # Should be v18.x.x or higher
npm --version   # Should be 9.x.x or higher
```

### Installation Steps

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/EcoTrack-Dashboard.git
cd EcoTrack-Dashboard
```

#### 2. Install Dependencies
```bash
npm install
```

This will install all required packages:
- React and React DOM
- TypeScript and type definitions
- Vite and plugins
- Recharts for visualizations
- ESLint and development tools

**Installation time**: Approximately 1-2 minutes depending on internet speed

#### 3. Start Development Server
```bash
npm run dev
```

You should see output like:
```
  VITE v7.2.4  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

#### 4. Open in Browser
Navigate to `http://localhost:5173` in your web browser.

**Success indicators:**
- Header with "EcoTrack" logo visible
- Light/Dark theme toggle functional
- Dashboard with statistics cards displayed
- No console errors in browser DevTools

---

## 📖 Usage Guide

### Step-by-Step Workflow

#### 1. **Log Your First Activity**

On the Dashboard, locate the "Log Activity" form:

1. **Select Activity Type** from the dropdown:
   - Streaming (for Netflix, YouTube, Disney+, etc.)
   - Video Call (for Zoom, Teams, Meet, etc.)
   - Email (for Gmail, Outlook, etc.)
   - Browsing (for general web surfing)

2. **Enter Duration** in minutes:
   - Type the number of minutes you spent on the activity
   - Example: 60 for one hour, 30 for half an hour

3. **Click "Log Activity"** button

4. **Observe the Update**:
   - Total carbon impact increases in the hero section
   - New entry appears in the Activity Table
   - Pie chart updates with new data
   - Statistics cards recalculate

**Example:**
```
Type: Streaming
Duration: 120 minutes (2 hours)
Result: 0.36 kg CO₂ added
```

#### 2. **View Your Dashboard**

The Dashboard provides a comprehensive overview:

**Hero Section:**
- Large display of total CO₂ emissions
- Real-world equivalents (km driven, phones charged)
- Visual emphasis on your cumulative impact

**Time Range Selector:**
- Filter activities by different periods
- Click "Last 7 days", "30 days", "6 months", or "year"
- Statistics automatically update for selected range

**Statistics Cards:**
- **Activities Logged**: Count of all entries
- **Highest Impact**: Activity producing most CO₂
- **Daily Average**: Estimated daily carbon (total ÷ 30)
- **Most Frequent**: Your most common activity type

**Activity Table:**
- Shows last 5 activities
- Displays type, duration, and carbon produced
- Newest activities appear first
- Empty state when no activities logged

**Emissions Chart:**
- Pie chart breakdown by activity type
- Color-coded segments (Streaming: teal, Video Call: blue, Email: yellow, Browsing: red)
- Interactive tooltips on hover
- Legend for easy identification

#### 3. **Explore Activity History**

Click "History" in the navigation header:

**History Page Features:**
- Complete list of all logged activities
- "Total Entries" card showing count
- "Total Emissions" card showing cumulative CO₂
- Full activity table with all entries
- "Clear History" button (use with caution!)

**Clearing History:**
1. Click "Clear History" button
2. Confirm the action (data cannot be recovered)
3. All activities are permanently removed
4. Return to Dashboard to start fresh

#### 4. **Switch Themes**

Click the theme toggle button in the header:
- **Sun icon (☀️)**: Switch to light mode
- **Moon icon (🌙)**: Switch to dark mode
- Preference is saved to localStorage
- Theme persists across browser sessions

#### 5. **Interpret Your Data**

**Understanding Carbon Values:**
- **0.01-0.10 kg CO₂**: Low impact (emails, short browsing)
- **0.10-0.50 kg CO₂**: Moderate impact (video calls)
- **0.50+ kg CO₂**: High impact (long streaming sessions)

**Real-World Comparisons:**
- **5 km driven**: Equivalent to 1 kg CO₂
- **120 phones charged**: Equivalent to 1 kg CO₂

**Making Reductions:**
- Reduce streaming quality (720p vs 4K)
- Limit video call duration
- Use audio-only when video isn't necessary
- Clear email inbox regularly (reduces server storage)

---

## ⚙️ Carbon Calculation Engine

### Scientific Foundation

The carbon calculation engine (`src/assets/Utility/carbonFngine.ts`) uses industry-standard conversion rates based on:
- Data center energy consumption (PUE: 1.58 average)
- Network infrastructure energy
- Device energy consumption
- Global electricity carbon intensity (0.475 kg CO₂/kWh)

### Calculation Formulas

#### Constants
```typescript
const CO2_PER_GB = 0.06; // kg CO₂ per GB of data transfer
const CO2_PER_HOUR_VIDEO_CALL = 0.15; // kg CO₂ per hour
```

#### Activity-Specific Algorithms

**1. Streaming (Netflix, YouTube)**
```typescript
Data Usage: 3 GB per hour (HD quality)
Formula: (duration / 60) × 3 × CO2_PER_GB
Example: 120 minutes = (120 / 60) × 3 × 0.06 = 0.36 kg CO₂
```

**Assumptions:**
- HD quality streaming (1080p)
- Average bitrate: 6 Mbps
- Includes data center processing and CDN delivery

**2. Video Calls (Zoom, Teams)**
```typescript
Formula: (duration / 60) × CO2_PER_HOUR_VIDEO_CALL
Example: 60 minutes = (60 / 60) × 0.15 = 0.15 kg CO₂
```

**Assumptions:**
- Two-way video communication
- Standard definition (720p)
- Includes encoding/decoding, transmission, and server processing

**3. Email (Gmail, Outlook)**
```typescript
Data Usage: ~0.004 kg CO₂ per email (average)
Formula: (duration / 2) × 0.004
Example: 10 minutes = (10 / 2) × 0.004 = 0.02 kg CO₂
```

**Assumptions:**
- Average email size: 75 KB (including attachments)
- 2 minutes per email (reading/composing)
- Includes email server storage and transmission

**4. Browsing (General Web)**
```typescript
Data Usage: 0.5 GB per hour
Formula: (duration / 60) × 0.5 × CO2_PER_GB
Example: 30 minutes = (30 / 60) × 0.5 × 0.06 = 0.015 kg CO₂
```

**Assumptions:**
- Mixed content (text, images, minimal video)
- Average page weight: 2 MB
- 15 pages per hour browsing

### Real-World Impact Translations

**Kilometers Driven:**
```typescript
Formula: totalCO2 × 5
Basis: Average car emits 0.2 kg CO₂ per km
Example: 1 kg CO₂ = 5 km driven
```

**Smartphones Charged:**
```typescript
Formula: totalCO2 × 120
Basis: Charging smartphone = ~8.3 Wh = 0.0083 kg CO₂
Example: 1 kg CO₂ = 120 full smartphone charges
```

### Data Sources

Calculations based on:
- **Carbon Trust** carbon footprint studies
- **IEA** (International Energy Agency) data center reports
- **The Shift Project** digital carbon footprint research
- **Global e-Sustainability Initiative (GeSI)** standards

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

### Architecture: React Context API

The application uses React Context API for centralized state management, providing a lightweight alternative to Redux for this application's scope.

### EcoContext Provider

**Location:** `src/context/EcoContext.tsx`

**Purpose:**
- Centralized activity storage
- CRUD operation methods
- Automatic localStorage synchronization
- Derived statistics calculations

### Context Structure

```typescript
interface EcoContextType {
  activities: Activity[];                           // All logged activities
  addActivity: (type: string, duration: number) => void;  // Create
  clearActivities: () => void;                      // Delete all
  totalCarbon: number;                              // Derived: sum of all carbon
}
```

### Provider Implementation

```typescript
export const EcoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activities, setActivities] = useState<Activity[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = activityService.getAll();
    setActivities(saved);
  }, []);

  // Save to localStorage on activities change
  useEffect(() => {
    activityService.saveAll(activities);
  }, [activities]);

  // ... CRUD methods

  return (
    <EcoContext.Provider value={{ activities, addActivity, clearActivities, totalCarbon }}>
      {children}
    </EcoContext.Provider>
  );
};
```

### Custom Hook: useEco

```typescript
export const useEco = (): EcoContextType => {
  const context = useContext(EcoContext);
  if (!context) {
    throw new Error('useEco must be used within EcoProvider');
  }
  return context;
};
```

**Usage in Components:**
```typescript
const { activities, addActivity, totalCarbon } = useEco();
```

### CRUD Operations

#### Create: addActivity
```typescript
const addActivity = (type: string, duration: number) => {
  const carbonProduced = calculateCarbon(type, duration);
  const newActivity: Activity = {
    id: Date.now(),              // Timestamp-based unique ID
    type,
    duration,
    carbonProduced
  };
  setActivities(prev => [...prev, newActivity]);
};
```

**Flow:**
1. Calculate carbon using engine
2. Create activity object with unique ID
3. Add to activities array
4. useEffect saves to localStorage
5. UI components re-render automatically

#### Read: activities
```typescript
// Access activities array directly from context
const { activities } = useEco();

// Filtering example
const recentActivities = activities
  .filter(a => isWithinTimeRange(a, '7days'))
  .slice(0, 5);
```

#### Update: Not Implemented
Activities are immutable records. Once logged, they cannot be edited. This design choice ensures:
- Data integrity
- Audit trail preservation
- Simplified state management

#### Delete: clearActivities
```typescript
const clearActivities = () => {
  setActivities([]);
  // useEffect automatically clears localStorage
};
```

**Usage:**
```typescript
if (confirm('Clear all activities?')) {
  clearActivities();
}
```

### Derived State: totalCarbon

```typescript
const totalCarbon = activities.reduce((sum, activity) => sum + activity.carbonProduced, 0);
```

**Characteristics:**
- Computed on-the-fly
- No separate state needed
- Always in sync with activities
- Efficient for array sizes < 10,000

### Persistence Strategy

**localStorage Integration:**
```typescript
// Service layer (src/services/activityServices.ts)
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

**Synchronization:**
1. **On Mount:** Load from localStorage
2. **On Change:** Save to localStorage automatically
3. **Cross-Tab:** Changes persist but don't sync between tabs (limitation of current implementation)

### State Flow Diagram

```
User Action (e.g., Log Activity)
        ↓
  Component calls addActivity()
        ↓
  Context updates activities state
        ↓
  useEffect triggers localStorage save
        ↓
  React re-renders components with new state
        ↓
  UI updates (table, chart, stats)
```

### Performance Considerations

**Current Optimizations:**
- Direct state access (no selectors needed for small state)
- useEffect dependencies optimized
- No unnecessary re-renders (React 19 automatic batching)

**Future Optimizations:**
- useMemo for expensive calculations (if activities > 1000)
- useCallback for stable function references
- React.memo for pure components
- Virtual scrolling for large activity lists

---

## 🎨 Styling & Theming

### CSS Architecture

The application uses a modern CSS architecture based on:
- **CSS Custom Properties** (variables) for theming
- **Component-scoped styles** for maintainability
- **Mobile-first responsive design**
- **Utility classes** for common patterns

### Theme System

**Location:** `src/index.css`

#### CSS Custom Properties

**Light Mode (Default):**
```css
:root {
  /* Colors */
  --primary: #059669;        /* Emerald green */
  --secondary: #3b82f6;      /* Blue */
  --accent: #f59e0b;         /* Amber */
  --danger: #ef4444;         /* Red */

  /* Surfaces */
  --bg-app: #f3f4f6;         /* Light gray background */
  --bg-card: #ffffff;        /* White cards */
  --bg-hover: #f9fafb;       /* Hover state */

  /* Text */
  --text-main: #111827;      /* Almost black */
  --text-secondary: #6b7280; /* Gray */
  --text-light: #9ca3af;     /* Light gray */

  /* Effects */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
  --border: #e5e7eb;         /* Light border */
  --border-radius: 12px;     /* Rounded corners */
}
```

**Dark Mode:**
```css
.dark {
  /* Surfaces */
  --bg-app: #111827;         /* Dark gray background */
  --bg-card: #1f2937;        /* Darker gray cards */
  --bg-hover: #374151;       /* Hover state */

  /* Text */
  --text-main: #f9fafb;      /* Almost white */
  --text-secondary: #d1d5db; /* Light gray */
  --text-light: #9ca3af;     /* Gray */

  /* Effects */
  --border: #374151;         /* Dark border */
}
```

#### Theme Toggle Implementation

**State Management:**
```typescript
const [theme, setTheme] = useState<'light' | 'dark'>(() => {
  return localStorage.getItem('theme') as 'light' | 'dark' || 'light';
});

const toggleTheme = () => {
  const newTheme = theme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  localStorage.setItem('theme', newTheme);
};
```

**DOM Application:**
```typescript
useEffect(() => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}, [theme]);
```

### Global Styles

**Location:** `src/index.css`

#### Typography
```css
body {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

#### Reset & Base Styles
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

### Utility Classes

**Card Component:**
```css
.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
```

**Button Styles:**
```css
.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn-danger {
  background: var(--danger);
  color: white;
}
```

**Layout Grids:**
```css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
```

### Component-Specific Styles

Each component has its own CSS file for encapsulation:

#### Header.css
```css
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  box-shadow: var(--shadow-md);
  padding: 1rem 2rem;
}
```

#### ImpactHero.css
```css
.impact-hero {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: white;
  padding: 3rem 2rem;
  border-radius: var(--border-radius);
  text-align: center;
}

.impact-hero .carbon-value {
  font-size: 4rem;
  font-weight: 700;
  line-height: 1;
}
```

#### ActivityTable.css
```css
.activity-table {
  width: 100%;
  border-collapse: collapse;
}

.activity-table tr:hover {
  background: var(--bg-hover);
  cursor: pointer;
}

.activity-table td {
  padding: 1rem;
  border-bottom: 1px solid var(--border);
}
```

### Responsive Design

**Breakpoints:**
```css
/* Mobile First */
/* 0-767px: Base styles (mobile) */

/* Tablet */
@media (min-width: 768px) {
  /* Tablet-specific adjustments */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Desktop-specific adjustments */
}

/* Large Desktop */
@media (min-width: 1440px) {
  /* Large screen optimizations */
}
```

**Mobile Optimizations:**
- Single column layouts
- Larger touch targets (min 44px)
- Readable font sizes (min 16px to prevent zoom)
- Horizontal scrolling for tables
- Collapsible navigation

### Animation & Transitions

**Standard Transition:**
```css
transition: all 0.2s ease;
```

**Hover Effects:**
```css
transform: translateY(-2px);  /* Lift effect */
box-shadow: var(--shadow-md); /* Depth increase */
```

**Theme Transitions:**
```css
* {
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}
```

### Gradient Usage

**Hero Sections:**
```css
background: linear-gradient(135deg, var(--primary), var(--secondary));
```

**Buttons:**
```css
background: linear-gradient(135deg, #10b981, #3b82f6);
```

**Hover Enhancement:**
```css
.btn:hover {
  background: linear-gradient(135deg, #059669, #2563eb); /* Slightly darker */
}
```

### Accessibility Considerations

**Color Contrast:**
- WCAG AA compliant contrast ratios
- Light mode: 4.5:1 minimum
- Dark mode: 7:1 for enhanced readability

**Focus Indicators:**
```css
button:focus,
input:focus,
select:focus {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}
```

**Reduced Motion:**
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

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
