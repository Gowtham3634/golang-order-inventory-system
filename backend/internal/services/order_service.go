package services

import (
	"errors"

	"github.com/example/order-inventory-platform/internal/models"
	"gorm.io/gorm"
)

type OrderItemInput struct {
	ProductID uint `json:"productId"`
	Quantity  int  `json:"quantity"`
}

func CreateOrder(database *gorm.DB, userID uint, items []OrderItemInput) (*models.Order, error) {
	if len(items) == 0 {
		return nil, errors.New("order must contain at least one item")
	}

	var order models.Order
	err := database.Transaction(func(tx *gorm.DB) error {
		order = models.Order{UserID: userID, Status: "PLACED"}
		if err := tx.Create(&order).Error; err != nil {
			return err
		}

		total := 0.0
		for _, item := range items {
			if item.Quantity <= 0 {
				return errors.New("quantity must be greater than zero")
			}

			var product models.Product
			if err := tx.First(&product, item.ProductID).Error; err != nil {
				return err
			}
			if product.Stock < item.Quantity {
				return errors.New("insufficient stock for product: " + product.Name)
			}

			product.Stock -= item.Quantity
			if err := tx.Save(&product).Error; err != nil {
				return err
			}

			orderItem := models.OrderItem{
				OrderID:   order.ID,
				ProductID: product.ID,
				Quantity:  item.Quantity,
				Price:     product.Price,
			}
			if err := tx.Create(&orderItem).Error; err != nil {
				return err
			}
			total += product.Price * float64(item.Quantity)
		}

		order.Total = total
		return tx.Save(&order).Error
	})
	if err != nil {
		return nil, err
	}

	if err := database.Preload("Items.Product").Preload("User").First(&order, order.ID).Error; err != nil {
		return nil, err
	}
	return &order, nil
}
