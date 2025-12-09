# TimeTrack AI - AI-Powered Daily Time Tracking & Analytics Dashboard

A modern, beautiful web application for tracking daily activities and analyzing time usage patterns with AI-powered insights.

## 🎯 Overview

TimeTrack AI helps users log their daily activities in minutes, ensuring the total duration doesn't exceed 1440 minutes (24 hours). Users can select any date to view detailed analytics including category breakdowns, visual charts, and productivity insights.

## ✨ Features

### Core Functionality
- **User Authentication**: Secure Google OAuth authentication
- **Activity Logging**: Track tasks with name, category, and duration (in minutes)
- **Smart Validation**: Prevents exceeding 1440 minutes per day
- **Date Selection**: View and track activities for any date
- **CRUD Operations**: Add, edit, and delete activities
- **Real-time Updates**: Instant UI updates after any changes

### Analytics Dashboard
- **Daily Summary**: Total hours logged and remaining time
- **Category Breakdown**: Pie chart showing time distribution across categories
- **Activity Durations**: Bar chart of individual activities
- **Coverage Percentage**: Visual indicator of how much of the day is tracked
- **Analyze Button**: Becomes active when total time is valid (≤ 1440 minutes)

### UI/UX Excellence
- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Glass Morphism**: Beautiful backdrop blur effects
- **Color Psychology**: Thoughtful use of indigo, purple, and pink gradients
- **No Data Screen**: Clean, informative view when no activities exist

### Categories Available
- Work
- Personal
- Exercise
- Learning
- Entertainment
- Sleep
- Meals
- Commute
- Other

## 🛠️ Technology Stack

### Frontend
- **React 19**: Modern React with hooks and functional components
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Recharts**: Beautiful, responsive charts
- **Lucide React**: Clean, modern icon library
- **React Router**: Client-side routing
- **date-fns**: Date formatting and manipulation

### Backend
- **Hono**: Fast, lightweight web framework
- **Cloudflare Workers**: Serverless edge computing
- **Cloudflare D1**: SQLite-based database
- **Zod**: Schema validation
- **Mocha Users Service**: Authentication SDK

### Development Tools
- **Vite**: Lightning-fast build tool
- **ESLint**: Code linting
- **TypeScript**: Static type checking

## 📁 Project Structure

```
├── src/
│   ├── react-app/
│   │   ├── components/
│   │   │   ├── Header.tsx          # App header with user info
│   │   │   ├── DateSelector.tsx    # Date picker component
│   │   │   ├── ActivityForm.tsx    # Form to add activities
│   │   │   ├── ActivityList.tsx    # List of activities with edit/delete
│   │   │   ├── Analytics.tsx       # Charts and analytics
│   │   │   └── NoDataScreen.tsx    # Empty state UI
│   │   ├── pages/
│   │   │   ├── Home.tsx            # Landing page
│   │   │   ├── AuthCallback.tsx    # OAuth callback handler
│   │   │   └── Dashboard.tsx       # Main dashboard
│   │   ├── App.tsx                 # Root component with routing
│   │   └── main.tsx                # React entry point
│   ├── worker/
│   │   └── index.ts                # Hono API backend
│   └── shared/
│       └── types.ts                # Shared TypeScript types
├── index.html                      # HTML entry point
├── package.json                    # Dependencies
└── README.md                       # This file
```

## 🗄️ Database Schema

### Activities Table
```sql
CREATE TABLE activities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  activity_date DATE NOT NULL,
  task_name TEXT NOT NULL,
  category TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

**Indexes:**
- `idx_activities_user_date` on (user_id, activity_date)
- `idx_activities_user_id` on (user_id)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- A Mocha account (for authentication)

### Installation

1. **Clone the repository** (or open in Mocha)
   ```bash
   git clone <your-repo-url>
   cd timetrack-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## 🎨 Design Philosophy

### Visual Design
- **Gradient Backgrounds**: Soft gradients (indigo → purple → pink) create a modern, premium feel
- **Glass Morphism**: Backdrop blur effects for depth and sophistication
- **Color Theory**: Indigo for trust, purple for creativity, pink for energy
- **Typography**: Clear hierarchy with bold headings and readable body text
- **Spacing**: Generous whitespace for breathing room
- **Shadows**: Layered shadows for elevation and depth

### Component Architecture
- **Modular Components**: Small, focused components for maintainability
- **Composition Pattern**: Complex UIs built from simple components
- **DRY Principles**: Reusable components extracted from repeated patterns
- **Controller Pattern**: Pages act as controllers, components handle presentation

### User Experience
- **Immediate Feedback**: Real-time validation and error messages
- **Progressive Disclosure**: Show information as needed
- **Optimistic Updates**: UI updates before server confirmation
- **Clear Navigation**: Intuitive flow between screens
- **Helpful Empty States**: Guide users when no data exists

## 📊 Analytics Features

### Daily Summary Card
- Total hours logged
- Remaining time for the day
- Coverage percentage

### Category Breakdown (Pie Chart)
- Visual distribution of time across categories
- Percentage breakdown
- Interactive tooltips with exact times
- Color-coded legend

### Activity Durations (Bar Chart)
- Top 10 longest activities
- Horizontal bar chart for easy comparison
- Tooltips showing exact durations

### Analyze Button
- Only active when daily total ≤ 1440 minutes
- Gateway to deeper AI insights (future feature)

## 🔒 Security

- **HTTP-Only Cookies**: Session tokens stored securely
- **Server-Side Validation**: All data validated in backend
- **User Isolation**: Activities scoped to authenticated user
- **SQL Injection Prevention**: Parameterized queries
- **CORS Protection**: Configured for security

## 🎯 Future Improvements

### Features
- **Dark Mode**: Toggle between light and dark themes
- **Timeline Visualization**: Visual timeline of daily activities
- **Weekly/Monthly Analytics**: Aggregate views beyond daily
- **AI Insights**: Smart recommendations based on patterns
- **Export Data**: Download analytics as PDF/CSV
- **Activity Templates**: Quick-add common activities
- **Goals & Targets**: Set and track time allocation goals
- **Notifications**: Reminders to log activities

### Technical
- **Offline Support**: PWA with service workers
- **Data Caching**: Faster load times
- **Optimistic Updates**: Better UX for mutations
- **Real-time Sync**: WebSocket updates across devices
- **Performance Monitoring**: Analytics and error tracking

## 📝 API Endpoints

### Authentication
- `GET /api/oauth/google/redirect_url` - Get OAuth redirect URL
- `POST /api/sessions` - Exchange code for session token
- `GET /api/users/me` - Get current user
- `GET /api/logout` - Log out user

### Activities
- `GET /api/activities/:date` - Get activities for a date
- `POST /api/activities` - Create new activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity

## 🤝 Contributing

This project was built as a demonstration of modern web development practices. Feel free to fork and extend it for your own use cases.

## 📄 License

MIT License - feel free to use this project for learning and building.

## 🙏 Acknowledgments

- Built with [Mocha](https://getmocha.com) - The AI app builder
- Icons by [Lucide](https://lucide.dev)
- Charts by [Recharts](https://recharts.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)

---

**Track smarter, work better.** Built with ❤️ using Mocha.
