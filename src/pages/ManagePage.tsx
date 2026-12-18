import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import type { Category } from '../types/product'

const DRAFT_KEY = 'manage_form_draft'

interface FormDraft {
  name: string
  price: string
  categoryId: string
}

function ManagePage() {
  const navigate = useNavigate()

  const [form, setForm] = useState<FormDraft>(() => {
    const saved = sessionStorage.getItem(DRAFT_KEY)
    return saved ? JSON.parse(saved) : { name: '', price: '', categoryId: '' }
  })

  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    axios
      .get<Category[]>('http://localhost:3000/categories')
      .then((res) => setCategories(res.data))
      .catch(() => {})
  }, [])

  useEffect(() => {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form))
  }, [form])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    await axios.post('http://localhost:3000/products', {
      name: form.name.trim(),
      price: Number(form.price),
      stock: 10,
      ...(form.categoryId ? { categoryId: Number(form.categoryId) } : {}),
    })

    sessionStorage.removeItem(DRAFT_KEY)
    navigate('/')
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8">
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">เพิ่มสินค้าใหม่</h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">ชื่อสินค้า</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="เช่น Webcam"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">ราคา (บาท)</label>
            <input
              type="number"
              required
              min={0}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="1200"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">หมวดหมู่</label>
            <select
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="">-- เลือกหมวดหมู่ --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            บันทึก
          </button>
        </form>
      </div>
    </main>
  )
}

export default ManagePage