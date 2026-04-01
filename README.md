# Finance Dashboard

A React.js + Vite project to visualize and manage personal finances.  
Includes role-based UI (Admin/Viewer), charts, search, and insights.

## Features
- Dashboard overview with summary cards (Balance, Income, Expenses)
- Time-based visualization (Balance Trend chart)
- Categorical visualization (Spending Breakdown pie chart)
- Transaction list with search/filter
- Role-based UI: Viewer can only see data, Admin can add transactions
- Insights section (highest spending category, total expenses, net balance)
- Responsive design for different screen sizes

## Technical Decisions
- **Framework:** React.js with Vite for fast development and hot reload
- **Styling:** Tailwind CSS for clean and responsive UI
- **State Management:** useState hooks for managing transactions, search, and role
- **Charts:** Recharts library for line and pie charts
- **Data:** Static mock data with ability to add new transactions (Admin only)
- **Role Simulation:** Simple frontend simulation (Viewer/Admin)

## Setup & Run

1. **Clone the repository**  
```bash
git clone https://github.com/NithinYD/finance-dashboard.git
2.Navigate into the project folder
cd finance-dashboard
3.Install dependencies
npm install
4.Start the development server
npm run dev
5.Open your browser
Visit http://localhost:5173 to see the Finance Dashboard.
