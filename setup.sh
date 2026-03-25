#!/bin/bash

# Kinetic Kitchen - Deployment Setup Script
# This script prepares your project for deployment to Vercel (frontend) and Render (backend)

echo "🚀 Kinetic Kitchen Deployment Setup"
echo "===================================="
echo ""

# Check if Node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node 18+."
    exit 1
fi

echo "✅ Node.js: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
echo ""

echo "Frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Frontend installation failed"
    exit 1
fi
cd ..

echo ""
echo "Backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Backend installation failed"
    exit 1
fi
cd ..

echo ""
echo "✅ All dependencies installed!"
echo ""

echo "📝 Environment Files:"
echo "  - Create frontend/.env from frontend/.env.example"
echo "  - Create backend/.env from backend/.env.example"
echo ""

echo "🚀 To start development:"
echo "  Terminal 1: cd frontend && npm run dev"
echo "  Terminal 2: cd backend && npm run dev"
echo ""

echo "📚 Next Steps:"
echo "  1. Read DEPLOYMENT.md for detailed deployment instructions"
echo "  2. Push to GitHub"
echo "  3. Deploy frontend to Vercel"
echo "  4. Deploy backend to Render"
echo ""

echo "✨ Setup complete! Happy coding! 🎉"
