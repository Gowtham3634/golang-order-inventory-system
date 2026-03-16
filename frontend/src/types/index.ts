export type User = {
  id: number
  name: string
  email: string
  role: string
}

export type Product = {
  id: number
  name: string
  sku: string
  description: string
  price: number
  stock: number
}

export type OrderItem = {
  id: number
  productId: number
  quantity: number
  price: number
  product: Product
}

export type Order = {
  id: number
  userId: number
  status: string
  total: number
  createdAt: string
  items: OrderItem[]
}
