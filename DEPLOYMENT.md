# 🚀 Vercel Deployment Guide for KucingKu

## Pre-Deployment Checklist

### 1. Prepare Your Assets
- [ ] Copy all images from your original `public/` folder to the new `public/` folder:
  - `logo.png`
  - `bg.png`
  - `git.png`
  - Any cat images

### 2. Backend Considerations

You have several options for the backend:

#### Option A: Deploy Backend Separately (Recommended for MySQL)
1. Deploy your Express backend to a service like:
   - Railway.app (supports MySQL)
   - Render.com
   - Heroku
   - DigitalOcean App Platform

2. Get your backend URL (e.g., `https://your-backend.railway.app`)

3. Create a `.env` file in your Vue project:
```
VITE_API_URL=https://your-backend.railway.app
```

#### Option B: Use Vercel Serverless Functions
1. Create an `api/` folder in your project root
2. Convert your Express routes to serverless functions
3. Use a serverless-compatible database (PlanetScale, Supabase, MongoDB Atlas)

Example serverless function (`api/login.js`):
```javascript
import { query } from '../lib/db'

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { username, password } = req.body
    // Your login logic here
    const user = await query('SELECT * FROM users WHERE username = ?', [username])
    // ... authentication logic
    res.status(200).json({ userId: user.id })
  }
}
```

#### Option C: Full Migration to Serverless
1. Use Supabase or Firebase for authentication and database
2. Update all API calls to use their SDKs
3. No separate backend needed

## Step-by-Step Vercel Deployment

### Method 1: Via Vercel Dashboard (Easiest)

1. **Push to GitHub:**
```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Migrate KucingKu to Vue.js"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/kucingku-vue.git
git branch -M main
git push -u origin main
```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Select your `kucingku-vue` repository
   - Configure:
     - **Framework Preset:** Vite
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
   - Add environment variable if needed:
     - Key: `VITE_API_URL`
     - Value: `your-backend-url`
   - Click "Deploy"

3. **Wait for deployment** (usually takes 1-2 minutes)

4. **Your site is live!** You'll get a URL like: `https://kucingku-vue.vercel.app`

### Method 2: Via Vercel CLI

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login:**
```bash
vercel login
```

3. **Deploy:**
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Choose your account
- Link to existing project? **N**
- Project name? `kucingku-vue`
- Directory? `./`
- Override settings? **N**

4. **Set environment variables:**
```bash
vercel env add VITE_API_URL
```

5. **Deploy to production:**
```bash
vercel --prod
```

## After Deployment

### 1. Test Your App
- [ ] Can you access the homepage?
- [ ] Can you register a new user?
- [ ] Can you login?
- [ ] Can you submit cat preferences?
- [ ] Do cat recommendations load?

### 2. Configure Domain (Optional)
1. Go to Vercel dashboard
2. Select your project
3. Go to Settings > Domains
4. Add your custom domain
5. Update DNS records as instructed

### 3. Monitor & Debug
- Check Vercel logs for any errors
- Use browser DevTools Network tab to debug API calls
- Enable Vercel Analytics for visitor tracking

## Common Issues & Solutions

### Issue: Images Not Showing
**Problem:** Images return 404
**Solution:** 
- Ensure images are in `public/` folder
- Reference them as `/image.png` (not `./assets/image.png`)
- Check image file names match exactly (case-sensitive)

### Issue: API Calls Failing (CORS Error)
**Problem:** Backend rejects requests from Vercel domain
**Solution:**
```javascript
// In your Express backend app.js
const cors = require('cors')
app.use(cors({
  origin: 'https://your-vercel-app.vercel.app',
  credentials: true
}))
```

### Issue: Environment Variables Not Working
**Problem:** `VITE_API_URL` is undefined
**Solution:**
- Ensure variable starts with `VITE_`
- Redeploy after adding env vars in Vercel dashboard
- Access via `import.meta.env.VITE_API_URL`

### Issue: Session Not Persisting
**Problem:** User logged out after refresh
**Solution:**
- Ensure `withCredentials: true` in axios config
- Backend must send proper CORS headers with credentials
- Use secure cookies in production

### Issue: Build Fails
**Problem:** Build fails during deployment
**Solution:**
1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in `package.json`
3. Run `npm run build` locally to test
4. Check Node.js version compatibility

## Performance Optimization

### 1. Enable Image Optimization
Use Vercel's Image Optimization:
```vue
<img :src="`/_vercel/image?url=${catImage}&w=400&q=75`" />
```

### 2. Add Loading States
Improve perceived performance with loading indicators

### 3. Enable Caching
Add caching headers in `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

## Monitoring

### Vercel Analytics
Enable in your Vercel dashboard to track:
- Page views
- User locations
- Performance metrics

### Error Tracking
Consider adding Sentry for error tracking:
```bash
npm install @sentry/vue
```

## Next Steps

1. **Custom Domain:** Set up your own domain
2. **SSL Certificate:** Automatically provided by Vercel
3. **CDN:** Already enabled by default
4. **Continuous Deployment:** Push to GitHub to auto-deploy
5. **Preview Deployments:** Each PR gets a preview URL

## Support

- Vercel Docs: https://vercel.com/docs
- Vue.js Docs: https://vuejs.org/
- Vite Docs: https://vitejs.dev/

## Rollback

If something goes wrong:
1. Go to Vercel dashboard
2. Select your project
3. Go to Deployments
4. Find a working deployment
5. Click "..." > "Promote to Production"

---

**Congratulations!** 🎉 Your KucingKu app is now live on Vercel!
