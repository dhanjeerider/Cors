# 🚀 Quick Start Guide

Get your TMDB proxy up and running in 5 minutes!

## 📦 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git (for cloning)
- TMDB API key ([Get one here](https://www.themoviedb.org/settings/api))

## ⚡ Local Development

### 1. Clone & Install

```bash
# Clone the repository
git clone <your-repo-url>
cd indian-tmdb-proxy

# Install dependencies
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Visit: `http://localhost:9002`

### 3. Test the Proxy

Open your browser and try:
```
http://localhost:9002/tmdb/movie/popular?api_key=YOUR_API_KEY
```

Replace `YOUR_API_KEY` with your actual TMDB API key.

## 🌐 Deploy to Vercel (Fastest)

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Option 2: Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts
```

Your proxy will be live at: `https://your-project.vercel.app`

## 🔧 Configuration

### Update Base URL in Your App

Once deployed, update your TMDB base URL:

```javascript
// Before
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

// After
const TMDB_BASE_URL = "https://your-project.vercel.app/tmdb";
```

### Example Usage

```javascript
// Fetch popular movies
const response = await fetch(
  `${TMDB_BASE_URL}/movie/popular?api_key=${YOUR_API_KEY}`
);
const data = await response.json();
console.log(data);
```

## 📱 Test Endpoints

Visit your deployed homepage to see all available endpoints with interactive examples!

### Popular Endpoints

**Movies:**
- `/tmdb/movie/popular?api_key=YOUR_KEY`
- `/tmdb/movie/top_rated?api_key=YOUR_KEY`
- `/tmdb/movie/upcoming?api_key=YOUR_KEY`

**TV Shows:**
- `/tmdb/tv/popular?api_key=YOUR_KEY`
- `/tmdb/tv/top_rated?api_key=YOUR_KEY`

**Search:**
- `/tmdb/search/movie?api_key=YOUR_KEY&query=avengers`
- `/tmdb/search/tv?api_key=YOUR_KEY&query=breaking+bad`

**Trending:**
- `/tmdb/trending/all/day?api_key=YOUR_KEY`
- `/tmdb/trending/movie/week?api_key=YOUR_KEY`

## 🎯 Common Use Cases

### 1. Movie Streaming App

```javascript
const TMDB_BASE = "https://your-proxy.vercel.app/tmdb";
const API_KEY = "your_api_key";

// Get movie details with all info
const movieId = 609681;
const url = `${TMDB_BASE}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,videos,images`;

const response = await fetch(url);
const movie = await response.json();
```

### 2. TV Show Discovery

```javascript
// Discover popular action TV shows
const url = `${TMDB_BASE}/discover/tv?api_key=${API_KEY}&with_genres=10759&sort_by=popularity.desc`;

const response = await fetch(url);
const shows = await response.json();
```

### 3. Search Functionality

```javascript
// Search for movies
const query = "avengers";
const url = `${TMDB_BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;

const response = await fetch(url);
const results = await response.json();
```

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### CORS Issues

The proxy is configured with CORS enabled. If you still face issues:
1. Check browser console for errors
2. Verify the proxy URL is correct
3. Ensure you're using the `/tmdb` prefix

### API Key Issues

- Make sure your API key is valid
- Check TMDB API status: https://www.themoviedb.org/
- Verify the key is included in query parameters

## 📚 Next Steps

1. ✅ Deploy to production
2. ✅ Add custom domain (optional)
3. ✅ Monitor usage and performance
4. ✅ Star the repository ⭐
5. ✅ Share with others!

## 🤝 Get Help

- 📱 [Telegram Group](https://t.me/+_lJ14CGAOgkxNGM9)
- 📖 Read [README.md](./README.md)
- 📖 Check [DEPLOYMENT.md](./DEPLOYMENT.md)
- 🐛 Open an issue on GitHub

## 🎉 Success!

You now have a working TMDB proxy that bypasses ISP blocking in India!

---

**Made with ❤️ by DHANJEE RIDER**
