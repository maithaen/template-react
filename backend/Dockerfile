# ============================================================================
# Backend Dockerfile - Multi-stage build
# ============================================================================

# Stage 1: Development
FROM golang:1.21-alpine AS development

WORKDIR /app

# Install air for hot reload
RUN go install github.com/cosmtrek/air@latest

# Copy go mod files
COPY go.mod go.sum ./

# Download dependencies
RUN go mod download

# Copy source code
COPY . .

# Expose port
EXPOSE 8080

# Start with air for hot reload
CMD ["air", "-c", ".air.toml"]

# ============================================================================
# Stage 2: Build
FROM golang:1.21-alpine AS build

WORKDIR /app

# Copy go mod files
COPY go.mod go.sum ./

# Download dependencies
RUN go mod download

# Copy source code
COPY . .

# Build the application
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-w -s" -o server ./cmd/server

# ============================================================================
# Stage 3: Production
FROM alpine:latest AS production

WORKDIR /app

# Install ca-certificates for HTTPS
RUN apk --no-cache add ca-certificates tzdata

# Copy binary from build stage
COPY --from=build /app/server .

# Expose port
EXPOSE 8080

# Run the binary
CMD ["./server"]
