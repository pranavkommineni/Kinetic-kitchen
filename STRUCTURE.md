# Kinetic Kitchen - Deployment Architecture

AI-powered nutrition and fitness tracking application with separated frontend and backend.

## 🏗️ Project Structure

```
kinetic-kitchen/
├── frontend/                 # React/Vite app → Deploy to Vercel
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vercel.json           # Vercel configuration
│   ├── .env.example
│   └── .gitignore
│
├── backend/                  # Express.js API → Deploy to Render
│   ├── src/
│   │   └── server.js         # Express server
│   ├── package.json
│   ├── .env.example
│   ├── render.yaml           # Render deployment config
│   └── .gitignore
│
├── package.json              # Root monorepo config
├── README.md
└── STRUCTURE.md
```

## 🚀 Deployment Setup

### Frontend → Vercel

**Vercel** hosts your React/Vite frontend.

#### Step 1: Prepare Frontend
```bash
cd frontend
npm install
npm run build
```

#### Step 2: Deploy to Vercel
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import GitHub repository
4. **Root Directory**: `frontend`
5. **Build Command**: `npm run build`
6. **Output Directory**: `dist`
7. **Environment Variables**:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`

#### Step 3: Add Custom Domain (Optional)
- Vercel provides free `.vercel.app` domain
- Connect custom domain in Vercel dashboard

### Backend → Render

**Render** hosts your Node.js/Express backend API.

#### Step 1: Prepare Backend
```bash
cd backend
npm install
```

#### Step 2: Deploy to Render
1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Create **New Web Service**
4. Connect GitHub repo
5. Configure:
   - **Name**: kinetic-kitchen-backend
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

#### Step 3: Set Environment Variables on Render
```
NODE_ENV=production
FRONTEND_URL=https://your-app.vercel.app
JWT_SECRET=your-secret-key-here
# Add database URL if using one
```

#### Step 4: Get Backend URL
After deployment, Render gives you: `https://kinetic-kitchen-backend.onrender.com`
- Update Frontend's `VITE_API_URL` environment variable with this URL

## 🔄 Integration Flow

```
User Browser
    ↓
Vercel (Frontend)
    ↓ (API calls)
Render (Backend)
    ↓
Database (optional)
```

## 📝 Environment Variables

### Frontend (`frontend/.env`)
```env
VITE_API_URL=https://kinetic-kitchen-backend.onrender.com/api
```

### Backend (`backend/.env`)
```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-app.vercel.app
JWT_SECRET=your-secure-secret
```

## 🔗 Important Links

- **Frontend Deployment**: [Vercel Documentation](https://vercel.com/docs)
- **Backend Deployment**: [Render Documentation](https://render.com/docs)
- **Environment Variable Configuration**:
  - [Vercel Envs](https://vercel.com/docs/concepts/projects/environment-variables)
  - [Render Envs](https://render.com/docs/environment-variables)

## ✅ Deployment Checklist

- [ ] Frontend code pushed to GitHub
- [ ] Backend code pushed to GitHub  
- [ ] Backend `package.json` has correct start script
- [ ] Vercel connected to GitHub (frontend folder)
- [ ] Render connected to GitHub (backend folder)
- [ ] Frontend env vars set (VITE_API_URL)
- [ ] Backend env vars set (FRONTEND_URL, JWT_SECRET, etc.)
- [ ] CORS configured in backend
- [ ] Test API endpoints from deployed frontend
- [ ] Set up custom domain (optional)
- [ ] Enable auto-deployment from GitHub

## 🔄 CI/CD Setup

Both Vercel and Render support automatic deployment:
- **Vercel**: Automatically deploys on push to main branch
- **Render**: Automatically deploys on push to main branch

## 📊 Performance Notes

- **Vercel**: Free tier includes:
  - 100 GB bandwidth/month
  - Auto-scaling
  - Global CDN
  - Serverless functions

- **Render**: Free tier includes:
  - 750 hours/month runtime
  - Auto-scaling
  - Limited resources (0.5 CPU, 512MB RAM)
  - Auto-sleeps after 15 mins inactivity

## 🆘 Troubleshooting

### CORS Errors
- Update `FRONTEND_URL` in backend `.env`
- Restart Render service

### API Not Responding
- Check backend `PORT` is set correctly
- Verify `VITE_API_URL` in frontend env vars
- Check backend logs on Render dashboard

### Build Failures
- Check build logs on Vercel/Render
- Ensure `package.json` exists in correct folder
- Verify Node version (18+ recommended)

---

**Ready to deploy!** 🎉
