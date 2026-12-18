import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { getCategoryName, type Product } from '../types/product'

function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const res = await axios.get<Product>(`http://localhost:3000/products/${id}`)
        setData(res.data)
      } catch {
        setError(`ไม่พบข้อมูลสินค้ารหัส ${id}`)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (isLoading) {
    return <p className="p-8 text-center text-gray-600">กำลังโหลดข้อมูล...</p>
  }

  if (error || !data) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
          {error ?? 'ไม่พบสินค้า'}
        </div>
        <Link to="/" className="mt-4 inline-block text-blue-600 hover:underline">
          ← กลับหน้าแรก
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">
        ← กลับหน้ารายการสินค้า
      </Link>

      <div className="mt-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {getCategoryName(data.category)}
        </span>
        <h1 className="mt-1 text-2xl font-bold text-gray-900">{data.name}</h1>
        <p className="mt-3 text-3xl font-bold text-gray-800">
          ฿{data.price.toLocaleString('th-TH')}
        </p>
        <p className="mt-2 text-sm text-gray-500">รหัสสินค้า: #{data.id}</p>
        <p className="mt-1 text-sm text-gray-500">คงเหลือ {data.stock} ชิ้น</p>
      </div>
    </main>
  )
}

export default ProductDetailPage