#!/bin/bash

# ===============================================================================
# Full-Stack Template Setup Script
# ===============================================================================
# This script automates project setup, renaming, and dependency installation
# for the React + GoFiber full-stack template.
# ===============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Default values
PROJECT_NAME="my-project"
AUTHOR="author"
INSTALL_DEPS=true
INIT_GIT=true

# Print banner
print_banner() {
    echo -e "${CYAN}"
    echo "╔═══════════════════════════════════════════════════════════════════╗"
    echo "║                                                                   ║"
    echo "║   🚀 Full-Stack Template Setup                                    ║"
    echo "║   React + TypeScript | GoFiber + MongoDB                          ║"
    echo "║                                                                   ║"
    echo "╚═══════════════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
}

# Print usage
print_usage() {
    echo -e "${YELLOW}Usage:${NC}"
    echo "  ./setup.sh [options]"
    echo ""
    echo -e "${YELLOW}Options:${NC}"
    echo "  -n, --name <name>       Project name (default: my-project)"
    echo "  -a, --author <author>   Author name (default: author)"
    echo "  --no-install            Skip dependency installation"
    echo "  --no-git                Skip git initialization"
    echo "  -h, --help              Show this help message"
    echo ""
    echo -e "${YELLOW}Example:${NC}"
    echo "  ./setup.sh --name \"awesome-app\" --author \"john-doe\""
}

# Print step
print_step() {
    echo -e "${BLUE}[STEP]${NC} $1"
}

# Print success
print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

# Print warning
print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Print error
print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Parse arguments
parse_args() {
    while [[ $# -gt 0 ]]; do
        case $1 in
            -n|--name)
                PROJECT_NAME="$2"
                shift 2
                ;;
            -a|--author)
                AUTHOR="$2"
                shift 2
                ;;
            --no-install)
                INSTALL_DEPS=false
                shift
                ;;
            --no-git)
                INIT_GIT=false
                shift
                ;;
            -h|--help)
                print_usage
                exit 0
                ;;
            *)
                print_error "Unknown option: $1"
                print_usage
                exit 1
                ;;
        esac
    done
}

# Check prerequisites
check_prerequisites() {
    print_step "Checking prerequisites..."
    
    local missing_deps=()
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        missing_deps+=("Node.js")
    else
        NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
        if [[ $NODE_VERSION -lt 18 ]]; then
            print_warning "Node.js version 18+ recommended. Current: $(node -v)"
        fi
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        missing_deps+=("npm")
    fi
    
    # Check Go
    if ! command -v go &> /dev/null; then
        missing_deps+=("Go")
    else
        GO_VERSION=$(go version | awk '{print $3}' | cut -d'.' -f2)
        if [[ $GO_VERSION -lt 21 ]]; then
            print_warning "Go version 1.21+ recommended."
        fi
    fi
    
    # Check Git (optional)
    if $INIT_GIT && ! command -v git &> /dev/null; then
        print_warning "Git not found. Skipping git initialization."
        INIT_GIT=false
    fi
    
    if [[ ${#missing_deps[@]} -gt 0 ]]; then
        print_error "Missing required dependencies: ${missing_deps[*]}"
        exit 1
    fi
    
    print_success "All prerequisites met!"
}

# Rename project
rename_project() {
    print_step "Renaming project to '$PROJECT_NAME'..."
    
    # Files to update
    local files=(
        "package.json"
        "frontend/package.json"
        "backend/go.mod"
        "docker-compose.yml"
        "docker-compose.prod.yml"
        "README.md"
    )
    
    for file in "${files[@]}"; do
        if [[ -f "$file" ]]; then
            # Replace project name
            if [[ "$OSTYPE" == "darwin"* ]]; then
                # macOS
                sed -i '' "s/template-react/${PROJECT_NAME}/g" "$file"
                sed -i '' "s/maithaen/${AUTHOR}/g" "$file"
            else
                # Linux
                sed -i "s/template-react/${PROJECT_NAME}/g" "$file"
                sed -i "s/maithaen/${AUTHOR}/g" "$file"
            fi
        fi
    done
    
    print_success "Project renamed successfully!"
}

# Create environment files
create_env_files() {
    print_step "Creating environment files..."
    
    # Frontend .env
    if [[ -f "frontend/.env.example" ]]; then
        cp frontend/.env.example frontend/.env
        print_success "Created frontend/.env"
    fi
    
    # Backend .env
    if [[ -f "backend/.env.example" ]]; then
        cp backend/.env.example backend/.env
        print_success "Created backend/.env"
    fi
}

# Install frontend dependencies
install_frontend() {
    print_step "Installing frontend dependencies..."
    
    cd frontend
    npm install
    cd ..
    
    print_success "Frontend dependencies installed!"
}

# Install backend dependencies
install_backend() {
    print_step "Installing backend dependencies..."
    
    cd backend
    go mod download
    go mod tidy
    cd ..
    
    print_success "Backend dependencies installed!"
}

# Initialize git repository
init_git() {
    print_step "Initializing git repository..."
    
    # Remove existing .git if present
    if [[ -d ".git" ]]; then
        rm -rf .git
    fi
    
    git init
    git add .
    git commit -m "Initial commit: ${PROJECT_NAME}"
    
    print_success "Git repository initialized!"
}

# Print final instructions
print_final_instructions() {
    echo ""
    echo -e "${GREEN}╔═══════════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║                                                                   ║${NC}"
    echo -e "${GREEN}║   ✅ Setup Complete!                                              ║${NC}"
    echo -e "${GREEN}║                                                                   ║${NC}"
    echo -e "${GREEN}╚═══════════════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${CYAN}Next steps:${NC}"
    echo ""
    echo -e "  ${YELLOW}1. Start the development environment:${NC}"
    echo "     docker-compose up -d"
    echo ""
    echo -e "  ${YELLOW}2. Or run services individually:${NC}"
    echo ""
    echo "     Frontend:"
    echo "       cd frontend && npm run dev"
    echo ""
    echo "     Backend:"
    echo "       cd backend && go run cmd/server/main.go"
    echo ""
    echo -e "  ${YELLOW}3. Access the application:${NC}"
    echo "     Frontend: http://localhost:5173"
    echo "     Backend:  http://localhost:8080"
    echo "     API Docs: http://localhost:8080/api"
    echo ""
    echo -e "${PURPLE}Happy coding! 🚀${NC}"
}

# Main function
main() {
    print_banner
    parse_args "$@"
    
    echo -e "${CYAN}Configuration:${NC}"
    echo "  Project Name: $PROJECT_NAME"
    echo "  Author: $AUTHOR"
    echo "  Install Dependencies: $INSTALL_DEPS"
    echo "  Initialize Git: $INIT_GIT"
    echo ""
    
    check_prerequisites
    rename_project
    create_env_files
    
    if $INSTALL_DEPS; then
        install_frontend
        install_backend
    fi
    
    if $INIT_GIT; then
        init_git
    fi
    
    print_final_instructions
}

# Run main function
main "$@"
