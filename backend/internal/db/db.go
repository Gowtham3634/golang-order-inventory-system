package db

import (
	"log"

	"github.com/example/order-inventory-platform/internal/models"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

func Connect(path string) (*gorm.DB, error) {
	database, err := gorm.Open(sqlite.Open(path), &gorm.Config{})
	if err != nil {
		return nil, err
	}

	if err := database.AutoMigrate(&models.User{}, &models.Product{}, &models.Order{}, &models.OrderItem{}); err != nil {
		return nil, err
	}

	seed(database)
	return database, nil
}

func seed(database *gorm.DB) {
	var count int64
	database.Model(&models.Product{}).Count(&count)
	if count > 0 {
		return
	}

	products := []models.Product{
		{Name: "Wireless Keyboard", SKU: "KB-1001", Description: "Compact wireless keyboard", Price: 49.99, Stock: 120},
		{Name: "Gaming Mouse", SKU: "MS-2002", Description: "Ergonomic RGB gaming mouse", Price: 29.99, Stock: 85},
		{Name: "USB-C Dock", SKU: "DK-3003", Description: "Multi-port USB-C docking station", Price: 89.99, Stock: 42},
	}

	if err := database.Create(&products).Error; err != nil {
		log.Println("seed error:", err)
	}
}
