# Inventra Management System

Inventra is a modern, comprehensive inventory and stock management system built with state-of-the-art web technologies. It allows businesses to track their product stock, sales, purchases, and expenses from a single, centralized dashboard.

![Inventra Management System Preview](./client/public/screen.gif)

*A preview of the Inventra Management System in action.*

## 🚀 Features

- **Advanced Dashboard**: Visualization of sales summaries, popular products, and key financial metrics.
- **Inventory Management**: Full list view of products with stock levels, prices, and ratings.
- **Product Tracking**: Seamlessly add new products and monitor detailed stock updates.
- **User Management**: Overview of registered system users.
- **Expense Analysis**: Categorized pie charts and time-series analysis for expense tracking.
- **Dark Mode**: Fully integrated dark and light theme support for a modern user experience.

## 🛠️ Technology Stack

### Frontend
- **Next.js 15+** (App Router)
- **React 19**
- **Redux Toolkit** (State Management)
- **RTK Query** (Data Fetching)
- **Tailwind CSS** (Styling)
- **Material UI Data Grid** (Table Management)
- **Recharts** (Data Visualization)
- **Lucide React** (Icons)

### Backend
- **Node.js & Express**
- **Prisma ORM**
- **PostgreSQL** (Database)
- **TypeScript**

## 📦 Installation & Setup

Follow these steps to get the project running in your local environment:

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/inventra-management.git
cd inventra-management
```

### 2. Backend Setup
```bash
cd server
npm install
# Create a .env file and add your database connection string
# Example: DATABASE_URL="postgresql://user:password@localhost:5432/inventra"
npx prisma generate
npx prisma db push
npm run seed  # To populate the database with sample data
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
# Create a .env.local file
# NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
npm run dev
```

## 📝 License

This project is licensed under the MIT License.
