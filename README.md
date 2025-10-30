# Indian TMDB Proxy

A simple, open-source reverse proxy for The Movie Database (TMDB) API. This proxy helps bypass ISP blocking in India (especially Jio) and provides fast loading CDN JSON responses.

Made by **DHANJEE RIDER** - [Telegram](https://t.me/+_lJ14CGAOgkxNGM9)

## 🚀 Features

- ✅ Bypass ISP blocking in India
- ✅ Fast CDN JSON responses
- ✅ Full TMDB API v3 support
- ✅ CORS enabled for all origins
- ✅ Ready to deploy on Vercel/Cloudflare
- ✅ Clean, modern UI with API documentation

## 📦 Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components

## 🛠️ Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Usage

### Base Proxy URL

Replace `https://api.themoviedb.org/3` with your deployed proxy URL + `/tmdb`:

```
https://your-domain.vercel.app/tmdb
```

### Example Endpoints

**Get Movie Details:**
```
/tmdb/movie/609681?api_key=YOUR_API_KEY
```

**Popular Movies:**
```
/tmdb/movie/popular?api_key=YOUR_API_KEY
```

**Search Movies:**
```
/tmdb/search/movie?api_key=YOUR_API_KEY&query=avengers
```

**Discover Movies:**
```
/tmdb/discover/movie?api_key=YOUR_API_KEY&with_genres=28&sort_by=popularity.desc
```

### For Streaming Scripts

If you have a TMDB streaming script, search for the TMDB base URL in your JavaScript files and replace it with your proxy URL:

```javascript
// Before
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

// After
const TMDB_BASE_URL = "https://your-domain.vercel.app/tmdb";
```

## 🔑 Getting TMDB API Key

1. Go to [TMDB](https://www.themoviedb.org/)
2. Create an account
3. Go to Settings → API
4. Request an API key
5. Use the API key in your requests

## 📝 API Documentation

Visit the homepage of your deployed app to see the full interactive API documentation with:
- Movie endpoints
- TV show endpoints
- Person endpoints
- Trending endpoints
- Genre endpoints
- Discover endpoints
- Advanced details with append_to_response

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy!

### Cloudflare Pages

1. Push your code to GitHub
2. Connect your repository to Cloudflare Pages
3. Set build command: `npm run build`
4. Set output directory: `.next`
5. Deploy!

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## ⚠️ Disclaimer

This proxy is for educational purposes. Make sure to comply with TMDB's terms of service and API usage guidelines.

## 📞 Contact

For questions or support, join our [Telegram Group](https://t.me/+_lJ14CGAOgkxNGM9)
