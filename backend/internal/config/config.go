package config

import (
	"os"
	"time"
)

// Config holds all configuration for the application
type Config struct {
	// Server
	Port string
	Env  string

	// MongoDB
	MongoURI    string
	MongoDBName string

	// JWT
	JWTSecret    string
	JWTExpiresIn time.Duration

	// CORS
	CorsOrigins string
}

// Load loads configuration from environment variables
func Load() *Config {
	jwtExpiry := os.Getenv("JWT_EXPIRES_IN")
	if jwtExpiry == "" {
		jwtExpiry = "24h"
	}

	expiryDuration, err := time.ParseDuration(jwtExpiry)
	if err != nil {
		expiryDuration = 24 * time.Hour
	}

	return &Config{
		Port:         getEnv("PORT", "8080"),
		Env:          getEnv("ENV", "development"),
		MongoURI:     getEnv("MONGO_URI", "mongodb://localhost:27017"),
		MongoDBName:  getEnv("MONGO_DB_NAME", "template_react"),
		JWTSecret:    getEnv("JWT_SECRET", "your-super-secret-key"),
		JWTExpiresIn: expiryDuration,
		CorsOrigins:  getEnv("CORS_ORIGINS", "http://localhost:5173"),
	}
}

// getEnv returns environment variable value or default
func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}
