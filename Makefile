# Makefile for template-react
# All frontend commands cd into frontend/ directory first

.PHONY: install dev build preview lint test test-watch test-coverage type-check clean docker-dev docker-prod docker-down backend backend-build help

# Default target
.DEFAULT_GOAL := help

#==============================================================================
# Frontend Commands
#==============================================================================

## Install frontend dependencies
install:
	cd frontend && npm install

## Run frontend dev server
dev:
	cd frontend && npm run dev

## Build frontend for production
build:
	cd frontend && npm run build

## Preview production build
preview:
	cd frontend && npm run preview

## Run ESLint
lint:
	cd frontend && npm run lint

## Run tests once
test:
	cd frontend && npm run test

## Run tests in watch mode
test-watch:
	cd frontend && npm run test:watch

## Run tests with coverage
test-coverage:
	cd frontend && npm run test:coverage

## TypeScript type checking
type-check:
	cd frontend && npm run type-check

## Clean node_modules and build artifacts
clean:
	cd frontend && rm -rf node_modules dist .vite

#==============================================================================
# Backend Commands
#==============================================================================

## Run backend dev server
backend:
	cd backend && go run cmd/server/main.go

## Build backend binary
backend-build:
	cd backend && go build -o bin/server ./cmd/server

## Run backend tests
backend-test:
	cd backend && go test ./...

#==============================================================================
# Docker Commands
#==============================================================================

## Start development containers
docker-dev:
	docker-compose up -d

## Start production containers
docker-prod:
	docker-compose -f docker-compose.prod.yml up -d --build

## Stop all containers
docker-down:
	docker-compose down

#==============================================================================
# Full Stack Commands
#==============================================================================

## Run both frontend and backend (requires concurrently or separate terminals)
dev-all:
	@echo "Starting backend..."
	@cd backend && go run cmd/server/main.go &
	@echo "Starting frontend..."
	@cd frontend && npm run dev

## Build everything
build-all: build backend-build

## Test everything
test-all: test backend-test

#==============================================================================
# Help
#==============================================================================

## Show this help message
help:
	@echo ""
	@echo "Usage: make [target]"
	@echo ""
	@echo "Frontend:"
	@echo "  install       Install frontend dependencies"
	@echo "  dev           Run frontend dev server"
	@echo "  build         Build frontend for production"
	@echo "  preview       Preview production build"
	@echo "  lint          Run ESLint"
	@echo "  test          Run tests once"
	@echo "  test-watch    Run tests in watch mode"
	@echo "  test-coverage Run tests with coverage"
	@echo "  type-check    TypeScript type checking"
	@echo "  clean         Clean node_modules and build artifacts"
	@echo ""
	@echo "Backend:"
	@echo "  backend       Run backend dev server"
	@echo "  backend-build Build backend binary"
	@echo "  backend-test  Run backend tests"
	@echo ""
	@echo "Docker:"
	@echo "  docker-dev    Start development containers"
	@echo "  docker-prod   Start production containers"
	@echo "  docker-down   Stop all containers"
	@echo ""
	@echo "Full Stack:"
	@echo "  dev-all       Run both frontend and backend"
	@echo "  build-all     Build everything"
	@echo "  test-all      Test everything"
	@echo ""
