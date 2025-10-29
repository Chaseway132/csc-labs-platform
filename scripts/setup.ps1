# CSC Labs Platform Setup Script for Windows (PowerShell)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  CSC Labs Platform Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js installation
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion found" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js 18+ from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check npm installation
Write-Host "Checking npm installation..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm $npmVersion found" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found. Please install npm" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
Write-Host ""

# Install root dependencies
Write-Host "Installing root dependencies..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install root dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Root dependencies installed" -ForegroundColor Green

# Install shared package dependencies
Write-Host "Installing shared package dependencies..." -ForegroundColor Cyan
Set-Location packages/shared
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install shared package dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Shared package dependencies installed" -ForegroundColor Green

# Build shared package
Write-Host "Building shared package..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to build shared package" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Shared package built" -ForegroundColor Green
Set-Location ../..

# Install backend dependencies
Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
Set-Location apps/backend
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install backend dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
Set-Location ../..

# Install frontend dependencies
Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
Set-Location apps/frontend
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install frontend dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green
Set-Location ../..

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Environment Variables" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Setup backend .env
if (!(Test-Path "apps/backend/.env")) {
    Write-Host "Creating backend .env file..." -ForegroundColor Yellow
    Copy-Item "apps/backend/.env.example" "apps/backend/.env"
    Write-Host "✓ Backend .env file created" -ForegroundColor Green
    Write-Host "⚠ Please update apps/backend/.env with your MongoDB URI and other credentials" -ForegroundColor Yellow
} else {
    Write-Host "✓ Backend .env file already exists" -ForegroundColor Green
}

# Setup frontend .env.local
if (!(Test-Path "apps/frontend/.env.local")) {
    Write-Host "Creating frontend .env.local file..." -ForegroundColor Yellow
    Copy-Item "apps/frontend/.env.local.example" "apps/frontend/.env.local"
    Write-Host "✓ Frontend .env.local file created" -ForegroundColor Green
} else {
    Write-Host "✓ Frontend .env.local file already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Update apps/backend/.env with your MongoDB URI" -ForegroundColor White
Write-Host "2. Update apps/backend/.env with your JWT secret" -ForegroundColor White
Write-Host "3. (Optional) Add M-Pesa credentials to apps/backend/.env" -ForegroundColor White
Write-Host ""
Write-Host "To start the development servers:" -ForegroundColor Yellow
Write-Host "  npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "Or start them separately:" -ForegroundColor Yellow
Write-Host "  npm run dev:backend  # Start backend on port 5000" -ForegroundColor Cyan
Write-Host "  npm run dev:frontend # Start frontend on port 3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "For more information, see SETUP.md" -ForegroundColor Yellow
Write-Host ""

