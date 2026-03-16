import { FormEvent, useEffect, useState } from 'react'
import { api } from '../api/client'
import { Order, Product } from '../types'

export default function OrdersPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedProductId, setSelectedProductId] = useState<number>(0)
  const [quantity, setQuantity] = useState<number>(1)
  const [error, setError] = useState('')

  const load = async () => {
    const [productData, orderData] = await Promise.all([
      api<Product[]>('/products'),
      api<Order[]>('/orders'),
    ])
    setProducts(productData)
    setOrders(orderData)
    if (productData.length && !selectedProductId) {
      setSelectedProductId(productData[0].id)
    }
  }

  useEffect(() => { load().catch(console.error) }, [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await api('/orders', {
        method: 'POST',
        body: JSON.stringify({
          items: [{ productId: Number(selectedProductId), quantity: Number(quantity) }],
        }),
      })
      setQuantity(1)
      load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create order')
    }
  }

  return (
    <div className="grid two-col">
      <section className="card">
        <h2>Create Order</h2>
        <form onSubmit={submit} className="form-grid">
          <select value={selectedProductId} onChange={(e) => setSelectedProductId(Number(e.target.value))}>
            {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
          </select>
          <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
          {error && <p className="error">{error}</p>}
          <button type="submit">Place Order</button>
        </form>
      </section>
      <section className="card">
        <h2>Orders</h2>
        <div className="orders-list">
          {orders.map((order) => (
            <article key={order.id} className="order-card">
              <div className="row-between">
                <strong>Order #{order.id}</strong>
                <span>{order.status}</span>
              </div>
              <p>Total: ${order.total.toFixed(2)}</p>
              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>{item.product.name} × {item.quantity}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
