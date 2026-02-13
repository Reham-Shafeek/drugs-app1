# Drug Management Application

A full-stack application for managing drugs, built with Node.js/Express and React/Vite.

## Features

- **View Drugs**: Card grid with images, prices, and descriptions.
- **Search**: Filter drugs by name or description in real time.
- **Sort**: Sort by newest/oldest, name A–Z/Z–A, or price low–high/high–low.
- **Add Drug**: Form with validation and success toast.
- **Edit Drug**: Update name, price, description, and image from the detail page.
- **Delete Drug**: Delete with a confirmation modal and toast feedback.
- **Drug Details**: Dedicated page with edit and back navigation.
- **Toast Notifications**: Success and error feedback without blocking the UI.
- **Responsive Design**: Dark-themed UI with Tailwind CSS; works on mobile and desktop.

## Tech Stack

- **Backend**: Node.js, Express, CORS
- **Frontend**: React, Vite, React Router, Tailwind CSS, Axios

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation & Running

### 1. Backend Setup

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env and add your MONGO_URI
```

### 2. Database Seeding (Optional)

```bash
# To populate the database with initial sample data
npm run seed
```

### 3. Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Alternative: All-in-one Installation

From the root directory, you can run:
```bash
npm run install-all
```
This will install both backend and frontend dependencies.

## Usage

1. Open your browser and go to `http://localhost:5173`.
2. Login with the following credentials:
   - **Email**: `admin@test.com`
   - **Password**: `123456`
3. Once logged in, you can view, add, and delete drugs.

## Folder Structure

```
drugs-app/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components (Navbar, DrugCard, Spinner, Alert)
│   │   ├── pages/          # Page components (Home, Login, AddDrug, DrugDetails)
│   │   ├── services/       # API services
│   │   └── ...
│   ├── tailwind.config.js
│   └── ...
├── index.js                # Backend Server
├── package.json            # Backend Dependencies
└── ...
```

## License

MIT
