import { useEffect, useState } from 'react'
import { api } from '../api/client'
import { Order, Product } from '../types'

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    api<Product[]>('/products').then(setProducts).catch(console.error)
    api<Order[]>('/orders').then(setOrders).catch(() => setOrders([]))
  }, [])

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const lowStock = products.filter((product) => product.stock < 50)

  return (
    <div className="grid two-col">
      <section className="card">
        <h2>Business Snapshot</h2>
        <div className="stats-grid">
          <div><strong>{products.length}</strong><span>Products</span></div>
          <div><strong>{orders.length}</strong><span>Orders</span></div>
          <div><strong>${totalRevenue.toFixed(2)}</strong><span>Revenue</span></div>
        </div>
      </section>
      <section className="card">
        <h2>Low Stock Alerts</h2>
        {lowStock.length === 0 ? <p>All products are healthy.</p> : (
          <ul>
            {lowStock.map((item) => <li key={item.id}>{item.name} — {item.stock} left</li>)}
          </ul>
        )}
      </section>
    </div>
  )
}
