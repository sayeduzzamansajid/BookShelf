# 📚 BookShelf — Personal Reading & Catalog Management System

> **Learn with Sumit (LWS) — Reactive Accelerator (Batch 5) | Assignment 4**  
> A modern, full-stack, responsive book exploration and personal reading shelf manager built with **React 19**, **Vite**, and **Node.js/Express**.

---

**Live app:** [https://my-book-shelf-sajid.vercel.app/](https://my-book-shelf-sajid.vercel.app/)

![BookShelf UI](./public/assets/UI.png)

## 🌟 Overview

**BookShelf** is an interactive, dark-themed digital bookshelf web application. It empowers readers and software engineers to discover curated books across diverse genres, filter and sort dynamically, search with real-time debouncing, and manage their personal reading list with milestone-based progress tracking and automated reading analytics.

---

## 🚀 Key Features & Full Functionality

### 1. 🔍 Book Discovery & Search
- **Debounced Instant Search**: Search books in real time across titles, authors, descriptions, and categories with an optimized 350ms debounce to minimize unnecessary network calls.
- **Dynamic Genre Filtering**: Filter catalog items by categories (e.g., *Tech*, *Productivity*, *Sci-Fi*, *History*, or *All*). Available genres are fetched directly from the backend.
- **Minimum Rating Filter**: Filter top-rated books with quick star rating presets (`Any Rating`, `4.6+ Stars`, `4.8+ Stars`).
- **Catalog Sorting**: Sort books seamlessly on the client side:
  - **Newest First**: Sorts by publication year in descending order.
  - **Oldest First**: Sorts by publication year in ascending order.
  - **Top Rated**: Sorts by rating in descending order.
- **Dynamic Book Counter**: Automatically reflects the exact number of matching books based on active filters and queries.
- **Spotlight Recommendation**: The Hero section dynamically showcases the top-ranked book recommendation from the current catalog.

### 2. 📖 Personal Reading Shelf Management
- **One-Click Add/Remove**: Add any book from the catalog or spotlight section directly to your reading shelf with instant toggle buttons.
- **Optimistic UI Updates**: State updates instantly in the UI for immediate user feedback and automatically rolls back if an API call fails.
- **Real-Time Shelf Badge Counter**: The navigation bar displays a live badge with the total number of books currently saved on your shelf.
- **Direct Shelf Removal**: Easily remove books from your shelf either through catalog cards or directly from the Shelf view.

### 3. 📊 Reading Progress & Milestone Tracking
- **Milestone-Based Progress Update**: Update reading progress directly from the Shelf view via select controls:
  - `0%` — Not Started
  - `25%` — Begun
  - `50%` — Halfway
  - `75%` — Finishing
  - `100%` — Completed
- **Dynamic Color-Coded Progress Bar**:
  - ⚪ `0%` — Neutral gray (`Not Started`)
  - 🔵 `1% - 99%` — Vivid blue (`Reading`)
  - 🟢 `100%` — Emerald green (`Completed`)
- **Reading Analytics Dashboard**: Summary metrics computed dynamically across the user's reading shelf:
  - **Total Books**: Total count of all books on the shelf.
  - **Currently Reading**: Count of books in active progress (1% to 99%).
  - **Completed Books**: Count of finished books (100%).

### 4. 🧭 State Management & Routing
- **Single Page Application (SPA) Routing**: Smooth client-side navigation between the **Catalog** (`home`) and **My Shelf** (`reading-list`) views without page reloads.
- **Context API Architecture**:
  - `BooksContext` / `BooksProvider`: Manages books data, genres, search queries, filter states, and catalog sorting.
  - `ShelfContext` / `ShelfProvider`: Manages reading shelf items, summary statistics, progress mutations, and optimistic add/remove workflows.
  - `NavigationContext` / `NavigationProvider`: Controls active routes and view transitions.
- **Custom Hooks**: Clean abstraction using `useBooks()`, `useShelf()`, and `useNavigation()`.

### 5. 🎨 Design, UX & Feedback System
- **Modern Dark Aesthetic**: Sleek palette (`#0A0A0A`, `#111111`, `#0077BC`, `#009866`, `#D97706`, `#DC2626`) with subtle ambient glow and typography powered by *Archivo Black*, *Inter*, and *JetBrains Mono*.
- **Interactive Toast Notifications**: Instant, animated floating toast notifications providing feedback for adding, removing, updating reading progress, or API errors.
- **Fully Responsive Layout**:
  - Desktop: Sticky sidebar with category filters and rating options.
  - Mobile & Tablet: Collapsible drawer for ratings and horizontal scrollable genre pills.
  - Mobile-friendly sticky search bar with clear button.
- **State Handling**: Comprehensive and styled UI states for **Loading** (spinners), **Errors** (diagnostic alerts), and **Empty States** (with quick-navigation CTA buttons).

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 19 (`react`, `react-dom`) |
| **Build Tool & Bundler** | Vite 8 |
| **Styling** | Tailwind CSS (v4) / Modern CSS Design Tokens |
| **Icons & Media** | Inline SVG Icons, SVG Book Artworks |
| **Backend Runtime** | Node.js |
| **Backend Framework** | Express.js (REST API on port `4020`) |
| **Linting** | Oxlint |



---

## 🔌 API Endpoints Reference

Base URL: `http://localhost:4020/api`

### 1. Books API

| Method | Endpoint | Query Parameters | Description |
|---|---|---|---|
| `GET` | `/books` | `search`, `genre`, `minRating`, `sort` | Retrieve list of books matching filters and search term. |
| `GET` | `/books/:id` | — | Retrieve complete details of a single book by ID. |

### 2. Genres API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/genres` | Retrieve all distinct book categories/genres available in the catalog. |

### 3. Reading List API

| Method | Endpoint | Payload / Params | Description |
|---|---|---|---|
| `GET` | `/reading-list` | — | Retrieve all books added to the user's reading shelf with progress data. |
| `GET` | `/reading-list/summary` | — | Retrieve reading metrics (`totalBooks`, `currentlyReading`, `completedBooks`). |
| `POST` | `/reading-list` | `{ "bookId": 1, "progress": 0 }` | Add a book to the user's reading shelf. |
| `PATCH` | `/reading-list/:id` | `{ "progress": 75 }` | Update reading progress (`0`, `25`, `50`, `75`, or `100`). |
| `DELETE` | `/reading-list/:id` | `id` (reading item id) | Remove a book from the reading shelf. |

---

## ⚡ Getting Started & Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (version `18.x` or higher recommended)
- `npm` or `yarn`

---

### Step 1: Start the Backend Server

The frontend relies on the backend running on **port `4020`**.

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Setup environment variables (if not already done)
cp .env.example .env

# Start the backend server
npm run dev
```

> ⚠️ **Important**: The backend server must run on port **`4020`** (`http://localhost:4020`). Do not modify the port number as evaluators test against this configuration.

---

### Step 2: Start the Frontend Application

Open a new terminal window:

```bash
# Navigate to the React app directory
cd app

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

Once started, open your browser and navigate to the local Vite URL (typically `http://localhost:5173`).

---

## 🧪 Available Scripts

### In `/app` (Frontend)
- `npm run dev`: Starts the Vite development server with Hot Module Replacement (HMR).
- `npm run build`: Bundles the application for production into `dist/`.
- `npm run preview`: Locally previews the production build.
- `npm run lint`: Runs `oxlint` to check for syntax and code quality issues.

### In `/backend` (Backend)
- `npm run dev`: Starts the Express server with nodemon auto-reloading on port 4020.
- `npm start`: Runs the Express server in production mode.
- `npm run seed`: Seeds the database with default catalog books and sample reading items.

---

## 🤝 Acknowledgements

Developed as part of **Module 4 - Assignment 4** in the **Learn with Sumit (LWS)** *Reactive Accelerator* program.