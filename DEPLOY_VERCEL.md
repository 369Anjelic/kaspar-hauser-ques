# 🚀 Deploy to Vercel - Kaspar Hauser Quest

## Quick Deploy (3 options)

### Option 1: GitHub Integration (Recommended)

1. **Create GitHub Repository**
   ```bash
   cd "C:\Users\Anjel\Kaspar Hauser Homepage"
   git remote add origin https://github.com/YOUR_USERNAME/kaspar-hauser-quest.git
   git branch -M main
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com/dashboard
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Click "Import"
   - Vercel auto-detects it's a static site
   - Click "Deploy"

3. **Done!** Your site is live at: `https://kaspar-hauser-quest.vercel.app`

---

### Option 2: Drag & Drop (Easiest)

1. Go to https://vercel.com/dashboard
2. Drag entire `C:\Users\Anjel\Kaspar Hauser Homepage` folder onto the dashboard
3. Wait for deployment to complete
4. Get your live URL instantly!

---

### Option 3: Vercel CLI

```bash
# Login to Vercel
vercel login

# Deploy
cd "C:\Users\Anjel\Kaspar Hauser Homepage"
vercel --prod
```

---

## Configuration

Your `vercel.json` is already configured:
```json
{
  "version": 2,
  "name": "kaspar-hauser-quest",
  "buildCommand": "echo 'Static site - no build needed'",
  "devCommand": "python -m http.server 3000",
  "public": true,
  "routes": [
    {
      "src": "/styles.css",
      "headers": {"Cache-Control": "public, max-age=3600"}
    },
    {
      "src": "/script.js",
      "headers": {"Cache-Control": "public, max-age=3600"}
    },
    {
      "src": "/(?!.*(js|css|svg|png|jpg|ico)).*",
      "dest": "/index.html"
    }
  ]
}
```

---

## Important: Bot Server API

⚠️ **CRITICAL:** The bot geofencing feature requires the bot server to be running!

### For Testing:
Bot runs locally on `localhost:3000`
- Works great for local testing
- Can't access from Vercel deployment (different domain)

### For Production:
You need to deploy the bot server separately:

1. **Option A: Deploy bot to Heroku/Railway/Render**
   ```bash
   cd "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4"
   # Deploy to your hosting service
   ```

2. **Update API URL in script.js**
   ```javascript
   const BOT_API_URL = 'https://your-bot-server.herokuapp.com/chat';
   ```

3. **Configure CORS on bot server**
   - Already enabled in server.js
   - But you need proper domain setup

---

## After Deployment

### Test Your Live Site

1. Open your Vercel URL
2. Scroll to "STARTEN SIE IHR ABENTEUER"
3. Click "📍 Standort ermitteln"
4. **Note:** Geofencing won't work unless bot server is also deployed

### View Analytics

Go to https://vercel.com/369anjelics-projects
- See real-time analytics
- Monitor errors and performance
- View deployment history

---

## Bot Server Deployment (Separate)

### Deploy to Heroku (Free Option Deprecated)

Try these free alternatives:
- **Railway.app** - Easy deployment
- **Render.com** - Good free tier
- **Replit** - Code + hosting
- **Fly.io** - Great for Node.js

### Example: Deploy to Railway

```bash
cd "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4"

# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Deploy
railway up

# Get your URL
railway env
```

Then update `script.js`:
```javascript
const BOT_API_URL = 'https://your-railway-app.railway.app/chat';
```

---

## Environment Variables on Vercel

For the homepage, no env vars needed (static site).

For the bot server deployment:
1. Go to project settings
2. Add "CLAUDE_API_KEY" environment variable
3. Add "PORT" (default 3000)
4. Redeploy

---

## Custom Domain

1. Go to your Vercel project settings
2. Click "Domains"
3. Add your custom domain (e.g., kaspar-hauser.de)
4. Update DNS records at your domain provider
5. Wait 24-48 hours for propagation

---

## SSL/HTTPS

✅ Automatic! Vercel provides free SSL on all domains.

---

## Performance Optimization

Your site is already optimized:
- ✅ Static files (no server needed)
- ✅ CSS/JS cached (3600 seconds)
- ✅ Gzipped delivery
- ✅ CDN globally distributed

---

## Troubleshooting

### "Geofencing not working"
- Bot server might not be deployed
- Check that bot API URL is reachable
- Verify CORS is enabled on bot server
- Check browser console for API errors

### "Map not loading"
- Check Leaflet CDN is accessible
- Verify OpenStreetMap tiles load
- Check browser console for errors

### "Chat stuck/not responding"
- Bot server not running
- API key invalid
- Network error (check DevTools Network tab)
- CORS issue

---

## Files Deployed

Homepage includes:
- ✅ index.html
- ✅ styles.css
- ✅ script.js
- ✅ vercel.json
- ✅ package.json
- ✅ All documentation

Bot server deploys separately:
- ✅ server.js
- ✅ package.json
- ✅ .env (with API key)

---

## Next Steps

1. **Deploy homepage to Vercel** (this project)
2. **Deploy bot server** to Railway/Render/other
3. **Update API URL** in script.js with bot server URL
4. **Redeploy homepage** with updated URL
5. **Test everything** on live domain

---

## Support

If deployment fails:
1. Check Vercel dashboard for error logs
2. Verify vercel.json is correct
3. Ensure all required files are present
4. Try Option 2 (Drag & Drop) for simplicity

---

**Ready to go live! 🚀**
