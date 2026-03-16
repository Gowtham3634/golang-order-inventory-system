package main

import (
	"log"

	"github.com/example/order-inventory-platform/internal/config"
	"github.com/example/order-inventory-platform/internal/db"
	"github.com/example/order-inventory-platform/internal/handlers"
	"github.com/example/order-inventory-platform/internal/middleware"
	"github.com/gin-gonic/gin"
)

func main() {
	cfg := config.Load()
	database, err := db.Connect(cfg.DBPath)
	if err != nil {
		log.Fatal("failed to connect database:", err)
	}

	authHandler := handlers.AuthHandler{DB: database, JWTSecret: cfg.JWTSecret}
	productHandler := handlers.ProductHandler{DB: database}
	orderHandler := handlers.OrderHandler{DB: database}

	r := gin.Default()
	r.Use(cors())

	api := r.Group("/api")
	{
		api.GET("/health", func(c *gin.Context) {
			c.JSON(200, gin.H{"status": "ok"})
		})
		api.POST("/auth/register", authHandler.Register)
		api.POST("/auth/login", authHandler.Login)
		api.GET("/products", productHandler.List)
	}

	protected := api.Group("/")
	protected.Use(middleware.Auth(cfg.JWTSecret))
	{
		protected.GET("/orders", orderHandler.List)
		protected.GET("/orders/:id", orderHandler.GetByID)
		protected.POST("/orders", orderHandler.Create)
		protected.POST("/products", productHandler.Create)
		protected.PUT("/products/:id/stock", productHandler.UpdateStock)
	}

	log.Printf("server running on :%s", cfg.Port)
	if err := r.Run(":" + cfg.Port); err != nil {
		log.Fatal(err)
	}
}

func cors() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	}
}
