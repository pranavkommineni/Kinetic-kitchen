# 🚀 Kinetic Kitchen - Deployment Guide

Complete guide to deploying **Kinetic Kitchen** on Vercel (Frontend) and Render (Backend).

## 🎯 Quick Start Deployment

### Prerequisites
- GitHub account with repository
- Vercel account (free)
- Render account (free)
- Git installed

---

## 📋 STEP-BY-STEP DEPLOYMENT

### 1️⃣ Prepare Your GitHub Repository

```bash
# Make sure everything is committed
git add .
git commit -m "Prepare for production deployment"
git push origin main
```

---

### 2️⃣ Frontend Deployment to Vercel

#### A. Create Vercel Account & Connect GitHub
1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** → **"Continue with GitHub"**
3. Authorize Vercel to access GitHub

#### B. Deploy Frontend
1. Click **"Add New..."** → **"Project"**
2. Select your GitHub repository
3. Configure project settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **"Deploy"**

#### C. Add Environment Variables
1. Go to project **Settings** → **Environment Variables**
2. Add (don't set value yet, we'll update after backend is deployed):
   ```
   VITE_API_URL = https://your-backend.onrender.com/api
   ```

#### Get Your Frontend URL
After deployment completes, Vercel gives you a URL like:
```
https://kinetic-kitchen.vercel.app
```
Save this for later!

---

### 3️⃣ Backend Deployment to Render

#### A. Create Render Account
1. Go to [render.com](https://render.com)
2. Click **"Sign Up"** → **"Sign up with GitHub"**
3. Authorize Render

#### B. Deploy Backend
1. Click **"New+"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure settings:
   - **Name**: `kinetic-kitchen-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (or upgraded)

#### C. Set Environment Variables
In the **Environment** section, add:
```
NODE_ENV=production
FRONTEND_URL=https://kinetic-kitchen.vercel.app
JWT_SECRET=your-secure-random-string-here
PORT=5000
```

#### D. Deploy
Click **"Create Web Service"** and wait for deployment to complete (2-3 minutes).

#### Get Your Backend URL
After deployment, Render shows your URL like:
```
https://kinetic-kitchen-backend.onrender.com
```

---

### 4️⃣ Connect Frontend to Backend

1. Go back to **Vercel** project dashboard
2. **Settings** → **Environment Variables**
3. Update `VITE_API_URL`:
   ```
   VITE_API_URL=https://kinetic-kitchen-backend.onrender.com/api
   ```
4. Vercel automatically rebuilds with the new environment variable

---

## 🔐 Environment Variables Reference

### Frontend - `frontend/.env.example`
```env
# Production Vercel
VITE_API_URL=https://kinetic-kitchen-backend.onrender.com/api

# Development
VITE_API_URL=http://localhost:5000/api
```

### Backend - `backend/.env.example`
```env
# Production Render
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://kinetic-kitchen.vercel.app
JWT_SECRET=your-super-secret-key-change-this
# DATABASE_URL=postgresql://...
```

---

## ✅ Verification Checklist

After deployment:

- [ ] Frontend loads at https://your-app.vercel.app
- [ ] Backend responds at https://your-backend.onrender.com/api/health
- [ ] Frontend can call backend API
- [ ] No CORS errors in browser console
- [ ] Forms and features work end-to-end
- [ ] Mobile responsive on deployed site

### Test Backend Health
```bash
curl https://your-backend.onrender.com/api/health
# Should return: {"status":"Server is running",...}
```

---

## 🔄 Automatic Updates

Both Vercel and Render are configured for automatic deployment:

🔄 **Every time you push to GitHub**:
1. Vercel automatically rebuilds and deploys frontend
2. Render automatically rebuilds and deploys backend
3. Your site updates within 2-5 minutes

---

## 📊 Deployment Architecture

```
┌─────────────────────────────────────────────┐
│        Your GitHub Repository               │
│  ┌──────────┐            ┌────────────┐     │
│  │ frontend/│            │ backend/   │     │
│  └─────┬────┘            └─────┬──────┘     │
└────────┼──────────────────────┼────────────┘
         │                      │
         ↓                      ↓
      Vercel               Render
    (Dashboard)           (Dashboard)
         │                  │
         ↓                  ↓
   Frontend App        Backend API
   (React/Vite)        (Express.js)
         │                  │
         └────────┬─────────┘
                  ↓
            User's Browser
            (Makes Requests)
```

---

## 🆘 Troubleshooting

### Issue: CORS Error in Frontend Console
**Solution**: 
1. Check backend `.env` has correct `FRONTEND_URL`
2. Restart backend on Render (redeploy)
3. Clear browser cache and reload

### Issue: Frontend Can't Connect to Backend
**Solution**:
1. Verify `VITE_API_URL` is set correctly in Vercel env vars
2. Check backend is running: `curl https://your-backend.onrender.com/api/health`
3. Ensure firewall/network allows the connection

### Issue: Build Fails on Vercel/Render
**Solution**:
1. Check build logs for specific errors
2. Ensure `package.json` exists in correct folder
3. Verify Node version compatibility

### Issue: Render Service Goes to Sleep
**Reason**: Free tier Render services sleep after 15 mins of inactivity
**Solution**: 
- Upgrade to paid plan, or
- Accept 30-second startup time on first request

### Issue: Commands Won't Run After `npm install`
**Solution**:
- Check that frontend and backend have separate `node_modules`
- Ensure `cd frontend` before running frontend commands
- Ensure `cd backend` before running backend commands

---

## 🎨 Custom Domains (Optional)

### Add Domain to Vercel
1. **Settings** → **Domains**
2. Enter your domain
3. Follow DNS configuration steps

### Add Domain to Render
1. **Settings** → **Custom Domain**
2. Enter your domain
3. Update DNS records

---

## 📈 Monitoring & Logs

### Vercel
- **Dashboard**: View deployments, logs, analytics
- **Real-time logs**: Settings → Logs

### Render
- **Dashboard**: View build status and resource usage
- **Logs**: View server logs in real-time
- **Metrics**: CPU and memory usage

---

## 🔐 Security Best Practices

- ✅ Never commit `.env` files
- ✅ Use environment variables for secrets
- ✅ Change `JWT_SECRET` to a random string
- ✅ Use HTTPS (automatic on Vercel/Render)
- ✅ Enable GitHub branch protection
- ✅ Review environment variables occasionally

---

## 📞 Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Render Docs**: https://render.com/docs
- **Express.js Docs**: https://expressjs.com
- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev

---

## 📝 Next Steps After Deployment

1. **Monitor your apps**
   - Check Vercel & Render dashboards regularly
   - Monitor error logs

2. **Build backend features**
   - Create API routes in `backend/src/routes/`
   - Connect to database when needed

3. **Optimize performance**
   - Add caching headers
   - Optimize database queries
   - Use CDN for static assets

4. **Add authentication**
   - Implement JWT in backend
   - Secure API endpoints
   - Add user registration/login

5. **Scale infrastructure** (as needed)
   - Upgrade Render plan for more resources
   - Add database (PostgreSQL, MongoDB)
   - Implement API rate limiting

---

**Congratulations! Your app is now deployed! 🎉**

Questions? Check the docs or reach out to support teams.
