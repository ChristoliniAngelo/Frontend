# KucingKu - Cat Adoption Recommendation System (Vue.js)

This is a Vue.js migration of the KucingKu cat adoption recommendation system, ready for deployment on Vercel.

## 🚀 Features

- User registration and authentication
- Cat preference form
- AI-powered cat recommendations using K-Means clustering
- Responsive design
- Modern Vue 3 with Composition API
- Vue Router for navigation

## 📁 Project Structure

```
kucingku-vue/
├── public/               # Static assets (images, logos)
├── src/
│   ├── assets/          # CSS and images
│   ├── components/      # Reusable Vue components
│   │   ├── Navbar.vue
│   │   └── Footer.vue
│   ├── views/           # Page components
│   │   ├── Home.vue
│   │   ├── Login.vue
│   │   ├── Register.vue
│   │   ├── Welcome.vue
│   │   ├── FormCat.vue
│   │   ├── Result.vue
│   │   └── Gratitude.vue
│   ├── router/          # Vue Router configuration
│   │   └── index.js
│   ├── App.vue          # Root component
│   └── main.js          # Application entry point
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── vercel.json          # Vercel deployment config
└── package.json         # Dependencies
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Run development server:**

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

3. **Build for production:**

```bash
npm run build
```

## 🌐 Vercel Deployment

### Method 1: Deploy via Vercel CLI

1. **Install Vercel CLI:**

```bash
npm install -g vercel
```

2. **Login to Vercel:**

```bash
vercel login
```

3. **Deploy:**

```bash
vercel
```

Follow the prompts to complete deployment.

### Method 2: Deploy via GitHub

1. **Push your code to GitHub:**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration
   - Click "Deploy"

### Environment Variables (if needed)

If you're connecting to a backend API, add these in Vercel dashboard:

```
VITE_API_URL=your_backend_api_url
```

## 🔧 Backend API Integration

The current setup uses placeholder API endpoints. You need to:

1. **Update API endpoints** in each view component:

   - Login.vue: `/api/login`
   - Register.vue: `/api/register`
   - Welcome.vue: `/api/get-username`
   - FormCat.vue: `/api/cat-preferences`
   - Result.vue: `/api/recommended-cats-user` and `/api/recommended-cats-cat`
2. **Options for backend:**

   - **Option A:** Deploy your Express backend separately and update API URLs
   - **Option B:** Use Vercel serverless functions
   - **Option C:** Migrate to a serverless database (e.g., PlanetScale, Supabase)

### Example: Vercel Serverless Functions

Create `api/` folder in root:

```javascript
// api/login.js
export default function handler(req, res) {
  if (req.method === 'POST') {
    const { username, password } = req.body;
    // Your login logic here
    res.status(200).json({ userId: '123' });
  }
}
```

## 📝 Migration Notes

### Key Changes from Vanilla JS:

1. **Routing:** Migrated from HTML files to Vue Router
2. **State Management:** Using Vue's reactive data instead of DOM manipulation
3. **Forms:** Using `v-model` for two-way binding
4. **Events:** Using Vue event handlers (`@click`, `@submit`)
5. **Session:** Still using `sessionStorage` (consider Vuex/Pinia for complex state)

### What Still Needs Configuration:

1. **Images:** Copy your images from `public/assets/` to `public/` folder
2. **Backend API:** Configure actual API endpoints
3. **Database:** Set up database connection for production
4. **Environment variables:** Configure for production

## 🎨 Assets Needed

Copy these files to the `public/` folder:

- `logo.png` - Your KucingKu logo
- `bg.png` - Background image
- `git.png` - GitHub icon
- Any cat images

## 🔐 Security Notes

- Never commit sensitive data (API keys, passwords) to Git
- Use environment variables for configuration
- Implement proper authentication on backend
- Add CORS configuration if backend is on different domain

## 📱 Features to Add (Optional)

- [ ] Pinia for state management
- [ ] Toast notifications for better UX
- [ ] Loading skeletons
- [ ] Image optimization
- [ ] PWA support
- [ ] Dark mode
- [ ] Multi-language support

## 🐛 Troubleshooting

**Issue:** Images not loading

- **Solution:** Ensure images are in `public/` folder and referenced as `/image-name.png`

**Issue:** API calls failing

- **Solution:** Check CORS settings on backend and update API URLs

**Issue:** Build fails

- **Solution:** Run `npm install` again and check for missing dependencies

## 📄 License

© 2024 KucingKu. All Rights Reserved

## 🤝 Contributing

This is a migration project. For the original repository, visit:
https://github.com/ChristoliniAngelo/KucingKu-Web.git
