# Movie Explorer

A **React study project** built by following the tutorial [Learn React With This ONE Project](https://www.youtube.com/watch?v=G6D9cBaLViA).

The goal of this project was to practise React fundamentals by building a movie discovery application and becoming familiar with the structure of a React application.

This is a learning project based on the tutorial, not an independently designed commercial product.

## Live Demo

[View Movie Explorer](https://movie-project-fawn.vercel.app/)

## Features

- Browse popular movies using the TMDB API
- Search for movies by title
- Add movies to favorites
- Remove movies from favorites
- Persist favorites using browser local storage
- Navigate between Home and Favorites pages

## Tech Stack

- React
- JavaScript (ES6+)
- Vite
- React Router
- CSS
- TMDB API
- Local Storage

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/DavidMelkadze/movie-project.git
cd movie-project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the API key

Create a `.env` file in the project root and add:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

Replace the placeholder with your own TMDB API key.

### 4. Run the development server

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## What I Practised

Through this project, I practised:

- Building reusable React components
- Managing state with `useState`
- Working with side effects using `useEffect`
- Sharing application state using React Context
- Fetching data from external APIs
- Working with `async/await`
- Handling forms and user input
- Rendering lists and using React keys
- Navigating with React Router
- Persisting data using local storage
- Deploying a Vite application with Vercel

## Acknowledgements

- Tutorial: [Learn React With This ONE Project](https://www.youtube.com/watch?v=G6D9cBaLViA)
- Movie data and images: [The Movie Database (TMDB)](https://www.themoviedb.org/)

This product uses the TMDB API but is not endorsed or certified by TMDB.

---

**Project Type:** Educational / Study Project

Created for learning and practising React development.
