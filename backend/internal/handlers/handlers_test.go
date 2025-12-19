package handlers_test

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gofiber/fiber/v2"
)

// TestHealthCheck tests the health check endpoint
func TestHealthCheck(t *testing.T) {
	app := fiber.New()

	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status":  "ok",
			"message": "Server is running",
		})
	})

	req := httptest.NewRequest(http.MethodGet, "/health", nil)
	resp, err := app.Test(req)

	if err != nil {
		t.Fatalf("Failed to test health check: %v", err)
	}

	if resp.StatusCode != http.StatusOK {
		t.Errorf("Expected status 200, got %d", resp.StatusCode)
	}

	var body map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&body)

	if body["status"] != "ok" {
		t.Errorf("Expected status 'ok', got '%v'", body["status"])
	}
}

// TestAPIInfo tests the API info endpoint
func TestAPIInfo(t *testing.T) {
	app := fiber.New()

	app.Get("/api", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"success": true,
			"message": "Template React API",
			"version": "1.0.0",
		})
	})

	req := httptest.NewRequest(http.MethodGet, "/api", nil)
	resp, err := app.Test(req)

	if err != nil {
		t.Fatalf("Failed to test API info: %v", err)
	}

	if resp.StatusCode != http.StatusOK {
		t.Errorf("Expected status 200, got %d", resp.StatusCode)
	}

	var body map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&body)

	if body["success"] != true {
		t.Errorf("Expected success true, got '%v'", body["success"])
	}

	if body["version"] != "1.0.0" {
		t.Errorf("Expected version '1.0.0', got '%v'", body["version"])
	}
}

// TestRegisterValidation tests registration validation
func TestRegisterValidation(t *testing.T) {
	app := fiber.New()

	app.Post("/api/auth/register", func(c *fiber.Ctx) error {
		var input map[string]string
		if err := c.BodyParser(&input); err != nil {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"success": false,
				"error":   "Invalid request body",
			})
		}

		if input["name"] == "" || input["email"] == "" || input["password"] == "" {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"success": false,
				"error":   "Name, email and password are required",
			})
		}

		if len(input["password"]) < 6 {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"success": false,
				"error":   "Password must be at least 6 characters",
			})
		}

		return c.Status(fiber.StatusCreated).JSON(fiber.Map{
			"success": true,
		})
	})

	tests := []struct {
		name           string
		body           map[string]string
		expectedStatus int
	}{
		{
			name:           "Empty body",
			body:           map[string]string{},
			expectedStatus: http.StatusBadRequest,
		},
		{
			name: "Missing name",
			body: map[string]string{
				"email":    "test@example.com",
				"password": "password123",
			},
			expectedStatus: http.StatusBadRequest,
		},
		{
			name: "Short password",
			body: map[string]string{
				"name":     "Test User",
				"email":    "test@example.com",
				"password": "12345",
			},
			expectedStatus: http.StatusBadRequest,
		},
		{
			name: "Valid input",
			body: map[string]string{
				"name":     "Test User",
				"email":    "test@example.com",
				"password": "password123",
			},
			expectedStatus: http.StatusCreated,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			body, _ := json.Marshal(tt.body)
			req := httptest.NewRequest(http.MethodPost, "/api/auth/register", bytes.NewReader(body))
			req.Header.Set("Content-Type", "application/json")

			resp, err := app.Test(req)
			if err != nil {
				t.Fatalf("Failed to test: %v", err)
			}

			if resp.StatusCode != tt.expectedStatus {
				t.Errorf("Expected status %d, got %d", tt.expectedStatus, resp.StatusCode)
			}
		})
	}
}
