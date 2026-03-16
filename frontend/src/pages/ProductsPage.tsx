import { FormEvent, useEffect, useState } from 'react'
import { api } from '../api/client'
import { Product } from '../types'

const initialForm = { name: '', sku: '', description: '', price: '', stock: '' }

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  const load = () => api<Product[]>('/products').then(setProducts).catch(console.error)
  useEffect(() => { load() }, [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await api('/products', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          stock: Number(form.stock),
        }),
      })
      setForm(initialForm)
      load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add product')
    }
  }

  return (
    <div className="grid two-col">
      <section className="card">
        <h2>Add Product</h2>
        <form onSubmit={submit} className="form-grid">
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} required />
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input placeholder="Price" type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
          {error && <p className="error">{error}</p>}
          <button type="submit">Save Product</button>
        </form>
      </section>
      <section className="card">
        <h2>Product Catalog</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>SKU</th><th>Price</th><th>Stock</th></tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
