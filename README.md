# 🌍 SkyNow — Weather & Travel App

<div align="center">

**Check the weather anywhere in the world before you travel — simple and fast.**

Built with React, Tailwind CSS, and DaisyUI

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-Components-5A0EF8?logo=daisyui&logoColor=white)](https://daisyui.com)

</div>

---

## ✨ Features

- 🔍 **Search** any country or city and instantly see live weather data
- 🌐 **Browse by continent** — explore countries organized by region
- 🃏 **Detailed country cards** with capital, population, currency, languages, and real-time weather (temperature, humidity, wind, cloud cover, weather condition)
- 🚩 **Flag rendering** via `flag-icons` — crisp, OS-independent, no emoji font issues
- 🔐 **Authentication system** (Login / Sign up) built with React Context API
- ❤️ **Favorites** — logged-in users can save countries and revisit them anytime
- 💾 **Persistent sessions** — auth state and favorites survive page refreshes via `localStorage`
- 📱 **Fully responsive** UI with a clean, modern RTL-friendly design

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Frontend** | React 19, React Router DOM |
| **Styling** | Tailwind CSS, DaisyUI |
| **Icons** | Lucide React, flag-icons |
| **Build Tool** | Vite |
| **State Management** | React Context API |
| **Data Persistence** | localStorage |
| **APIs** | [REST Countries](https://restcountries.com), [Open-Meteo](https://open-meteo.com) |
| **Workflow** | Git Flow |

---

## 📸 Preview

> _Add your screenshots here_
>
> ```md
> ![Home Page](./screenshots/home.png)
> ![Country Card](./screenshots/country-card.png)
> ![Favorites](./screenshots/favorites.png)
> ```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/sepehrdsh/weather-travel-app.git

# Navigate to the project folder
cd weather-travel-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at `http://localhost:5173` 🎉

---

## 📁 Project Structure

```
src/
├── assets/            # Images and static assets
├── Components/        # Reusable components (Header, Footer, Modal, Login, Signup)
├── Context/           # AuthContext — global auth & favorites state
├── Pages/
│   ├── Home/          # Home, Hero, CountriesNav
│   ├── Countries/     # Browse countries by continent
│   ├── CountryCard/   # Detailed country + weather view
│   ├── CountryPC/     # Country preview card
│   ├── Favorites/     # Saved favorite countries
│   └── About/         # About page
├── App.jsx            # Route definitions
└── main.jsx           # App entry point
```

---

## 🔑 How Authentication Works

This project uses a lightweight, front-end-only auth system for demonstration purposes:

1. **Sign up** → user data is saved to `localStorage`
2. **Login** → credentials are validated against the stored user
3. **Session persistence** → the logged-in user is restored from `localStorage` on every page load
4. **Favorites** → tied to the authenticated user and persisted the same way

> ⚠️ **Note:** This is a front-end demo project. Passwords are stored in plain text in `localStorage` and there is no real backend — do not use this pattern in production.

---

## 🌿 Branching Strategy

This project follows **Git Flow**:

- `main` → production-ready code
- `develop` → integration branch for ongoing development
- `feature/*` → individual features (e.g. `feature/login-signup`)

---

## 📝 License

This project is open source and available for learning purposes.

---

<div align="center">

Made with ❤️ by **Sepehr**

</div>
