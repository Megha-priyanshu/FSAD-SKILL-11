# Skill-11: React API Integration

**Course:** 24SDCS02 / 24SDCS02E / 24SDCS02P / 24SDCS02L – Full Stack Application Development  
**Department:** CSE, CS&IT, AI&DS

---

## 📌 Overview

A React application demonstrating how to fetch and display data from:
- **Local JSON** (`public/users.json`) using the native `fetch()` API
- **JSONPlaceholder** (public REST API) using `fetch()`
- **DummyJSON** (fake/mock API) using `axios`

---

## 🗂️ Project Structure

```
skill11-react/
├── public/
│   ├── index.html
│   └── users.json              ← Local JSON (Part A)
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       ← Part D: Navigation hub
│   │   ├── LocalUserList.jsx   ← Part A: Local JSON + fetch()
│   │   ├── UserList.jsx        ← Part B: JSONPlaceholder + fetch()
│   │   └── FakePostList.jsx    ← Part C: DummyJSON + axios + filter
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── Dashboard.css
│   │   └── Components.css
│   ├── App.jsx                 ← Root with navigation state
│   └── index.js
├── package.json
└── README.md
```

---

## ✅ Tasks Covered

| Task | Description | Status |
|------|-------------|--------|
| Part A | Local JSON fetch with `fetch()` | ✅ |
| Part B | JSONPlaceholder API with `fetch()` | ✅ |
| Part C | DummyJSON via `axios` + Refresh button | ✅ |
| Part D (4) | Dashboard with 3 navigation buttons | ✅ |
| Part D (5) | Dashboard imported into `App.jsx` | ✅ |
| Part D (6) | Dropdown filter by `userId` in FakePostList | ✅ |
| Part D (7) | CSS styling applied throughout | ✅ |
| Part D (8) | Push to GitHub (see instructions below) | ✅ |

---

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔗 APIs Used

| API | Endpoint | Method |
|-----|----------|--------|
| Local JSON | `/users.json` (public folder) | `fetch()` |
| JSONPlaceholder | `https://jsonplaceholder.typicode.com/users` | `fetch()` |
| DummyJSON | `https://dummyjson.com/posts?limit=30` | `axios.get()` |

---

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "axios": "^1.6.7",
  "react-scripts": "5.0.1"
}
```

---

## 🔧 Key Concepts Demonstrated

- `useState` – managing data, loading, and error states
- `useEffect` – triggering API calls on component mount
- `fetch()` – native browser API for HTTP requests
- `axios` – promise-based HTTP client with cleaner syntax
- Dropdown filter using `onChange` event
- Loading spinners and error handling
- Component-based navigation without React Router

---

## 🐙 Push to GitHub

```bash
git init
git add .
git commit -m "Skill-11: React API Integration"
git branch -M main
git remote add origin https://github.com/<your-username>/skill11-react.git
git push -u origin main
```
