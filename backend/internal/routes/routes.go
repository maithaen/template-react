package routes

import (
	"github.com/gofiber/fiber/v2"

	"github.com/maithaen/template-react/backend/internal/config"
	"github.com/maithaen/template-react/backend/internal/database"
	"github.com/maithaen/template-react/backend/internal/handlers"
	"github.com/maithaen/template-react/backend/internal/middleware"
)

// Setup sets up all API routes
func Setup(app *fiber.App, cfg *config.Config) {
	// Set database
	database.SetDatabase(cfg.MongoDBName)

	// API group
	api := app.Group("/api")

	// API version info
	api.Get("/", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"success": true,
			"message": "Template React API",
			"version": "1.0.0",
		})
	})

	// Auth routes (public)
	authHandler := handlers.NewAuthHandler(cfg)
	auth := api.Group("/auth")
	auth.Post("/register", authHandler.Register)
	auth.Post("/login", authHandler.Login)
	auth.Get("/me", middleware.Protected(cfg), authHandler.GetMe)

	// User routes (protected)
	userHandler := handlers.NewUserHandler()
	users := api.Group("/users", middleware.Protected(cfg))
	users.Get("/", userHandler.GetAll)
	users.Get("/:id", userHandler.GetByID)
	users.Put("/:id", userHandler.Update)
	users.Delete("/:id", userHandler.Delete)
}
