# ===============================================================================
# Full-Stack Template Setup Script (PowerShell)
# ===============================================================================
# This script automates project setup, renaming, and dependency installation
# for the React + GoFiber full-stack template.
# ===============================================================================

param(
    [Parameter(HelpMessage = "Project name")]
    [Alias("n")]
    [string]$Name = "my-project",

    [Parameter(HelpMessage = "Author name")]
    [Alias("a")]
    [string]$Author = "author",

    [Parameter(HelpMessage = "Skip dependency installation")]
    [switch]$NoInstall,

    [Parameter(HelpMessage = "Skip git initialization")]
    [switch]$NoGit,

    [Parameter(HelpMessage = "Show help message")]
    [Alias("h")]
    [switch]$Help
)

# Color functions
function Write-ColorOutput {
    param(
        [string]$Message,
        [string]$ForegroundColor = "White"
    )
    Write-Host $Message -ForegroundColor $ForegroundColor
}

function Write-Step {
    param([string]$Message)
    Write-Host "[STEP] " -ForegroundColor Blue -NoNewline
    Write-Host $Message
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] " -ForegroundColor Green -NoNewline
    Write-Host $Message
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] " -ForegroundColor Yellow -NoNewline
    Write-Host $Message
}

function Write-Error {
    param([string]$Message)
    Write-Host "[ERROR] " -ForegroundColor Red -NoNewline
    Write-Host $Message
}

# Print banner
function Show-Banner {
    Write-Host ""
    Write-Host "╔═══════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
    Write-Host "║                                                                   ║" -ForegroundColor Cyan
    Write-Host "║   🚀 Full-Stack Template Setup                                    ║" -ForegroundColor Cyan
    Write-Host "║   React + TypeScript | GoFiber + MongoDB                          ║" -ForegroundColor Cyan
    Write-Host "║                                                                   ║" -ForegroundColor Cyan
    Write-Host "╚═══════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
    Write-Host ""
}

# Print usage
function Show-Usage {
    Write-Host "Usage:" -ForegroundColor Yellow
    Write-Host "  .\setup.ps1 [options]"
    Write-Host ""
    Write-Host "Options:" -ForegroundColor Yellow
    Write-Host "  -Name, -n <name>       Project name (default: my-project)"
    Write-Host "  -Author, -a <author>   Author name (default: author)"
    Write-Host "  -NoInstall             Skip dependency installation"
    Write-Host "  -NoGit                 Skip git initialization"
    Write-Host "  -Help, -h              Show this help message"
    Write-Host ""
    Write-Host "Example:" -ForegroundColor Yellow
    Write-Host '  .\setup.ps1 -Name "awesome-app" -Author "john-doe"'
}

# Check prerequisites
function Test-Prerequisites {
    Write-Step "Checking prerequisites..."
    
    $missingDeps = @()
    
    # Check Node.js
    try {
        $nodeVersion = (node -v) -replace 'v', ''
        $nodeMajor = [int]($nodeVersion.Split('.')[0])
        if ($nodeMajor -lt 18) {
            Write-Warning "Node.js version 18+ recommended. Current: v$nodeVersion"
        }
    }
    catch {
        $missingDeps += "Node.js"
    }
    
    # Check npm
    $npmExists = Get-Command npm -ErrorAction SilentlyContinue
    if (-not $npmExists) {
        $missingDeps += "npm"
    }
    
    # Check Go
    try {
        $goVersion = (go version)
        $goMinor = [int](($goVersion -split ' ')[2] -replace 'go1\.', '' -split '\.' | Select-Object -First 1)
        if ($goMinor -lt 21) {
            Write-Warning "Go version 1.21+ recommended."
        }
    }
    catch {
        $missingDeps += "Go"
    }
    
    # Check Git
    if (-not $NoGit) {
        $gitExists = Get-Command git -ErrorAction SilentlyContinue
        if (-not $gitExists) {
            Write-Warning "Git not found. Skipping git initialization."
            $script:NoGit = $true
        }
    }
    
    if ($missingDeps.Count -gt 0) {
        Write-Error "Missing required dependencies: $($missingDeps -join ', ')"
        exit 1
    }
    
    Write-Success "All prerequisites met!"
}

# Rename project files
function Rename-ProjectFiles {
    Write-Step "Renaming project to '$Name'..."
    
    $files = @(
        "package.json",
        "frontend\package.json",
        "backend\go.mod",
        "docker-compose.yml",
        "docker-compose.prod.yml",
        "README.md"
    )
    
    foreach ($file in $files) {
        if (Test-Path $file) {
            $content = Get-Content $file -Raw
            $content = $content -replace 'template-react', $Name
            $content = $content -replace 'maithaen', $Author
            Set-Content $file $content -NoNewline
        }
    }
    
    Write-Success "Project renamed successfully!"
}

# Create environment files
function New-EnvFiles {
    Write-Step "Creating environment files..."
    
    if (Test-Path "frontend\.env.example") {
        Copy-Item "frontend\.env.example" "frontend\.env"
        Write-Success "Created frontend\.env"
    }
    
    if (Test-Path "backend\.env.example") {
        Copy-Item "backend\.env.example" "backend\.env"
        Write-Success "Created backend\.env"
    }
}

# Install frontend dependencies
function Install-Frontend {
    Write-Step "Installing frontend dependencies..."
    
    Push-Location frontend
    npm install
    Pop-Location
    
    Write-Success "Frontend dependencies installed!"
}

# Install backend dependencies
function Install-Backend {
    Write-Step "Installing backend dependencies..."
    
    Push-Location backend
    go mod download
    go mod tidy
    Pop-Location
    
    Write-Success "Backend dependencies installed!"
}

# Initialize git repository
function Initialize-Git {
    Write-Step "Initializing git repository..."
    
    if (Test-Path ".git") {
        Remove-Item ".git" -Recurse -Force
    }
    
    git init
    git add .
    git commit -m "Initial commit: $Name"
    
    Write-Success "Git repository initialized!"
}

# Print final instructions
function Show-FinalInstructions {
    Write-Host ""
    Write-Host "╔═══════════════════════════════════════════════════════════════════╗" -ForegroundColor Green
    Write-Host "║                                                                   ║" -ForegroundColor Green
    Write-Host "║   ✅ Setup Complete!                                              ║" -ForegroundColor Green
    Write-Host "║                                                                   ║" -ForegroundColor Green
    Write-Host "╚═══════════════════════════════════════════════════════════════════╝" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "  1. Start the development environment:" -ForegroundColor Yellow
    Write-Host "     docker-compose up -d"
    Write-Host ""
    Write-Host "  2. Or run services individually:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "     Frontend:"
    Write-Host "       cd frontend; npm run dev"
    Write-Host ""
    Write-Host "     Backend:"
    Write-Host "       cd backend; go run cmd/server/main.go"
    Write-Host ""
    Write-Host "  3. Access the application:" -ForegroundColor Yellow
    Write-Host "     Frontend: http://localhost:5173"
    Write-Host "     Backend:  http://localhost:8080"
    Write-Host "     API Docs: http://localhost:8080/api"
    Write-Host ""
    Write-Host "Happy coding! 🚀" -ForegroundColor Magenta
}

# Main execution
function Main {
    if ($Help) {
        Show-Usage
        exit 0
    }
    
    Show-Banner
    
    Write-Host "Configuration:" -ForegroundColor Cyan
    Write-Host "  Project Name: $Name"
    Write-Host "  Author: $Author"
    Write-Host "  Install Dependencies: $(-not $NoInstall)"
    Write-Host "  Initialize Git: $(-not $NoGit)"
    Write-Host ""
    
    Test-Prerequisites
    Rename-ProjectFiles
    New-EnvFiles
    
    if (-not $NoInstall) {
        Install-Frontend
        Install-Backend
    }
    
    if (-not $NoGit) {
        Initialize-Git
    }
    
    Show-FinalInstructions
}

# Run main
Main
