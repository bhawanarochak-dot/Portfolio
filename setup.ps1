# Dr. Bhawana Portfolio - Setup Script
# PowerShell script for Windows

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Dr. Bhawana Portfolio Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js from https://nodejs.org" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Check for images
Write-Host "Checking for image assets..." -ForegroundColor Yellow
$imagePath = "public\images"
$requiredImages = @("dr-bhawana.jpg", "phd-1.jpg", "phd-2.jpg", "phd-3.jpg")
$missingImages = @()

foreach ($img in $requiredImages) {
    $fullPath = Join-Path $imagePath $img
    if (Test-Path $fullPath) {
        Write-Host "✓ Found: $img" -ForegroundColor Green
    } else {
        Write-Host "✗ Missing: $img" -ForegroundColor Red
        $missingImages += $img
    }
}

Write-Host ""

if ($missingImages.Count -gt 0) {
    Write-Host "⚠ Missing Images:" -ForegroundColor Yellow
    Write-Host "Please upload the following images to public/images/ folder:" -ForegroundColor Yellow
    foreach ($img in $missingImages) {
        Write-Host "  - $img" -ForegroundColor Yellow
    }
    Write-Host ""
    Write-Host "See public/images/README.md for image guidelines." -ForegroundColor Cyan
} else {
    Write-Host "✓ All image assets found!" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Upload missing images (if any) to public/images/" -ForegroundColor White
Write-Host "2. Run 'npm run dev' to start development server" -ForegroundColor White
Write-Host "3. Open http://localhost:5173 in your browser" -ForegroundColor White
Write-Host "4. When ready, run 'npm run deploy' to publish" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see:" -ForegroundColor Cyan
Write-Host "  - README.md (overview)" -ForegroundColor White
Write-Host "  - QUICKSTART.md (5-minute guide)" -ForegroundColor White
Write-Host "  - DEPLOYMENT.md (complete deployment guide)" -ForegroundColor White
Write-Host ""
