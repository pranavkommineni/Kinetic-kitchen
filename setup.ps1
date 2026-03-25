# Kinetic Kitchen - Deployment Setup Script (PowerShell)
# This script prepares your project for deployment to Vercel (frontend) and Render (backend)

Write-Host "🚀 Kinetic Kitchen Deployment Setup" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node is installed
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node 18+" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
Write-Host ""

Write-Host "Frontend dependencies..." -ForegroundColor Cyan
Set-Location frontend
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Frontend installation failed" -ForegroundColor Red
    exit 1
}
Set-Location ..

Write-Host ""
Write-Host "Backend dependencies..." -ForegroundColor Cyan
Set-Location backend
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Backend installation failed" -ForegroundColor Red
    exit 1
}
Set-Location ..

Write-Host ""
Write-Host "✅ All dependencies installed!" -ForegroundColor Green
Write-Host ""

Write-Host "📝 Environment Files:" -ForegroundColor Yellow
Write-Host "  - Create frontend\.env from frontend\.env.example"
Write-Host "  - Create backend\.env from backend\.env.example"
Write-Host ""

Write-Host "🚀 To start development:" -ForegroundColor Cyan
Write-Host "  Terminal 1: cd frontend && npm run dev"
Write-Host "  Terminal 2: cd backend && npm run dev"
Write-Host ""

Write-Host "📚 Next Steps:" -ForegroundColor Yellow
Write-Host "  1. Read DEPLOYMENT.md for detailed deployment instructions"
Write-Host "  2. Push to GitHub"
Write-Host "  3. Deploy frontend to Vercel"
Write-Host "  4. Deploy backend to Render"
Write-Host ""

Write-Host "✨ Setup complete! Happy coding! 🎉" -ForegroundColor Green
