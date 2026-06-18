# KPM-EPEROLEHAN | Contract Management System

A modern web-based contract management system for Kementerian Pendidikan Malaysia (Ministry of Education Malaysia) with role-based access control for HQ (KPM) and State (JPN) administrators.

## 🎨 Design Features

- Modern glassmorphism UI inspired by contemporary design trends
- Gradient backgrounds with purple (#2D1B69) primary color scheme
- Responsive layout with mobile-friendly sidebar navigation
- Smooth animations and transitions
- Professional dashboard with real-time statistics

## 👥 User Roles & Features

### KPM (HQ Administrator) - 5 Main Features

| # | Feature | Description |
|---|---------|-------------|
| 1 | **Dashboard** | Overview of all contracts, statistics across all states, performance metrics |
| 2 | **Contracts** | View and manage all contracts across all states with advanced filtering |
| 3 | **Schools** | Manage school records with full CRUD operations |
| 4 | **Companies** | Manage companies with search by name/registration number |
| 5 | **Users** | Manage JPN administrators and HQ users with state assignment |

### JPN (State Administrator) - 2 Main Features

| # | Feature | Description |
|---|---------|-------------|
| 1 | **Dashboard** | State-specific dashboard with 6 status cards (Total, Draft, Submitted, Approved, Rejected, Revision) |
| 2 | **Contracts** | Create, view, filter, and export contracts for their state |

## 🔐 Login Credentials

### KPM Administrator (HQ)
```
Email: kpm@eperolehan.gov.my
Password: kpm123
```

### JPN Johor Administrator (State)
```
Email: jpn.johor@eperolehan.gov.my
Password: jpn123
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd kpm-draft-ui
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 📁 Project Structure

```
kpm-draft-ui/
├── app/
│   ├── page.tsx              # Login page (main entry)
│   ├── layout.tsx            # Root layout with auth provider
│   ├── globals.css           # Global styles and Tailwind
│   ├── kpm/                  # KPM (HQ) pages
│   │   ├── dashboard/        # HQ dashboard
│   │   ├── contracts/        # All contracts management
│   │   ├── schools/          # Schools management
│   │   ├── companies/        # Companies management
│   │   └── users/            # User management
│   └── jpn/                  # JPN (State) pages
│       ├── dashboard/        # State dashboard
│       └── contracts/        # State contracts
├── components/
│   ├── sidebar.tsx           # Navigation sidebar
│   └── dashboard-layout.tsx  # Layout wrapper
├── lib/
│   ├── types.ts              # TypeScript types
│   ├── auth-context.tsx      # Authentication context
│   └── data.ts               # Sample data
├── sample images/            # Reference UI screenshots
└── package.json
```

## 🎯 Key Features Implemented

### Authentication
- Login page with role-based redirect
- Session persistence using localStorage
- Protected routes with role validation
- Logout functionality

### Dashboard (KPM)
- Statistics cards with trend indicators
- Quick action cards for navigation
- State-wise contract overview
- Recent activity feed
- Performance metrics

### Contracts (Both Roles)
- Search by school, company, or creator
- Filter by status and date range
- Export to Excel and PDF (functional buttons)
- Pagination
- Create new contract (with modal form)
- View contract details (with modal view)

### Schools (KPM)
- Search and filter by state
- Add/Edit/Delete schools
- Modal forms for CRUD operations

### Companies (KPM)
- Search by name or registration number
- Add/Edit/Delete companies
- Modal forms for CRUD operations

### Users (KPM)
- Search by name or email
- Filter by role
- Add/Edit/Delete users
- Role assignment (KPM/JPN)
- State assignment for JPN users

## 🎨 UI Components

- **Glass Card**: Semi-transparent cards with backdrop blur
- **Status Badges**: Color-coded status indicators
- **Input Fields**: Modern inputs with focus states
- **Buttons**: Primary and secondary button styles
- **Sidebar**: Collapsible navigation with user info
- **Modals**: For create/edit/view operations

## 📊 Status Colors

| Status | Color | Usage |
|--------|-------|-------|
| Draft | Gray | Initial state |
| Submitted | Blue | Pending review |
| Approved | Green | Successfully approved |
| Rejected | Red | Not approved |
| Revision | Orange | Needs changes |

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts (ready for implementation)
- **State Management**: React Context (Auth)

## 📝 Notes

- All data is currently stored in-memory (sample data)
- Authentication is demo-based (check credentials above)
- Export functionality shows alert (ready for backend integration)
- Forms provide validation feedback
- Mobile-responsive design

## 🔜 Future Enhancements

- Backend API integration
- Database persistence
- Real file uploads for contracts
- Advanced analytics and reporting
- Notification system
- Audit trail for all actions

## 📄 License

© 2026 Kementerian Pendidikan Malaysia. All rights reserved.
