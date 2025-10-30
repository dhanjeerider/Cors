# Deployment Guide

This guide will help you deploy the Indian TMDB Proxy to various platforms.

## 🚀 Quick Deploy

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

**Steps:**
1. Click the "Deploy with Vercel" button above
2. Connect your GitHub account
3. Import this repository
4. Click "Deploy"
5. Your proxy will be live at `https://your-project.vercel.app`

**Custom Domain (Optional):**
1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### Cloudflare Pages

**Steps:**
1. Push your code to GitHub
2. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. Go to "Pages" → "Create a project"
4. Connect your GitHub repository
5. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `.next`
   - **Framework preset:** Next.js
6. Click "Save and Deploy"

### Netlify

**Steps:**
1. Push your code to GitHub
2. Log in to [Netlify](https://app.netlify.com/)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
6. Click "Deploy site"

### Railway

**Steps:**
1. Push your code to GitHub
2. Log in to [Railway](https://railway.app/)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will auto-detect Next.js and deploy
6. Your proxy will be live at `https://your-project.railway.app`

### Render

**Steps:**
1. Push your code to GitHub
2. Log in to [Render](https://render.com/)
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Build command:** `npm install && npm run build`
   - **Start command:** `npm start`
6. Click "Create Web Service"

## 🔧 Environment Variables

If you want to set a default API key (optional):

```env
TMDB_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

Add these in your deployment platform's environment variables section.

## 📊 Performance Optimization

### Vercel Edge Functions (Advanced)

For even faster response times, you can convert the proxy to use Edge Functions:

1. Update `src/app/tmdb/[...slug]/route.ts`
2. Add at the top:
   ```typescript
   export const runtime = 'edge';
   ```

### Caching Strategy

The proxy is configured with `cache: 'no-store'` to ensure fresh data. If you want to enable caching:

1. Modify the fetch call in `route.ts`
2. Add cache headers:
   ```typescript
   cache: 'force-cache',
   next: { revalidate: 3600 } // Cache for 1 hour
   ```

## 🔒 Security Considerations

1. **Rate Limiting:** Consider adding rate limiting to prevent abuse
2. **API Key Protection:** Never commit your TMDB API key to the repository
3. **CORS:** The proxy allows all origins (`*`). Restrict if needed for production

## 📈 Monitoring

### Vercel Analytics

Enable Vercel Analytics to monitor:
- Request counts
- Response times
- Error rates
- Geographic distribution

### Custom Monitoring

Add monitoring tools like:
- Sentry for error tracking
- LogRocket for session replay
- Google Analytics for usage stats

## 🆘 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Type Errors

```bash
# Run type checking
npm run typecheck
```

### CORS Issues

Ensure the headers are properly set in `vercel.json` and the route handler.

## 📞 Support

For deployment issues, join our [Telegram Group](https://t.me/+_lJ14CGAOgkxNGM9)
