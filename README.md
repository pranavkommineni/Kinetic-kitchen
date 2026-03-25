# 🍽️ Kinetic Kitchen

AI-powered nutrition and fitness tracking application with separated frontend and backend architecture.

**Deployed**: Frontend on Vercel | Backend on Render

---

## 📁 Project Structure

```
kinetic-kitchen/
├── frontend/          # React/Vite app → Deploy to Vercel
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
│
├── backend/           # Express.js API → Deploy to Render
│   ├── src/
│   ├── package.json
│   └── render.yaml
│
├── DEPLOYMENT.md      # Step-by-step deployment guide
├── STRUCTURE.md       # Architecture documentation
└── README.md
```

---

## 🚀 Deployment Overview

| Component | Platform | Config File |
|-----------|----------|-------------|
| **Frontend** | [Vercel](https://vercel.com) | `frontend/vercel.json` |
| **Backend** | [Render](https://render.com) | `backend/render.yaml` |

---

## ⚡ Quick Deploy

### Frontend → Vercel

1. Push code to GitHub
2. Go to Vercel dashboard
3. Select repo → `frontend/` folder
4. Set environment variable: `VITE_API_URL` = backend URL
5. Deploy ✅

```
Frontend: https://app-name.vercel.app
```

### Backend → Render

1. Go to Render dashboard
2. Create Web Service → Connect GitHub
3. Select repo → `backend/` folder
4. Set environment variables (NODE_ENV, FRONTEND_URL, JWT_SECRET)
5. Deploy ✅

```
Backend: https://app-name.onrender.com
```

---

## 💻 Local Development

### Setup

```bash
# Install dependencies
npm install

# Or separately:
cd frontend && npm install
cd ../backend && npm install
```

### Run Development

```bash
# Terminal 1: Frontend
cd frontend
npm run dev          # http://localhost:5173

# Terminal 2: Backend
cd backend
npm run dev          # http://localhost:5000
```

---

## 🔧 Environment Variables

### Frontend `.env`
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend `.env`
```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your-secret-key
```

---

## 📚 Documentation

- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Detailed deployment steps
- **[STRUCTURE.md](./STRUCTURE.md)** - Architecture & setup
- **[frontend/vercel.json](./frontend/vercel.json)** - Vercel config
- **[backend/render.yaml](./backend/render.yaml)** - Render config

---

## 🔗 API Architecture

```
Frontend (React/Vercel)
        ↓
   HTTP Requests
        ↓
Backend API (Express/Render)
        ↓
   Response
```

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel connected to repo (frontend folder)
- [ ] Render connected to repo (backend folder)
- [ ] Environment variables configured
- [ ] CORS enabled in backend
- [ ] Frontend can reach backend API
- [ ] Test all features

---

## 🎯 Features

- User authentication
- Nutrition tracking
- Meal recommendations
- Progress analytics
- Responsive UI

---

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Hosting**: Vercel + Render
- **Database**: (Ready for integration)

---

## 📝 Scripts

### Frontend
```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview build
```

### Backend
```bash
npm run dev      # Development with auto-reload
npm start        # Production server
```

### Root
```bash
npm run setup    # Install all dependencies
npm run dev      # Run both frontend & backend
npm run build    # Build frontend
```

---

## 🔐 Security Notes

- Never commit `.env` files
- Use strong JWT_SECRET
- Validate all API inputs
- Enable CORS properly
- Use HTTPS in production (automatic)

---

## 🆘 Issues?

See [DEPLOYMENT.md](./DEPLOYMENT.md) for troubleshooting guide.

---

**Get started**: [DEPLOYMENT.md](./DEPLOYMENT.md) 🚀
