import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'
import StatCard from '../components/StatCard'
import { getCategoryName, type Product } from '../types/product'

const LOW_STOCK_THRESHOLD = 5 
const SEARCH_KEY = 'product_search'
const CATEGORY_KEY = 'product_category'
const FAVORITES_KEY = 'favorite_products'

function HomePage() {
  const [data, setData] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)


  const [search, setSearch] = useState<string>(
    () => sessionStorage.getItem(SEARCH_KEY) ?? ''
  )
  const [selectedCategory, setSelectedCategory] = useState<string>(
    () => sessionStorage.getItem(CATEGORY_KEY) ?? ''
  )

  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem(FAVORITES_KEY)
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const res = await axios.get<Product[]>('http://localhost:3000/products')
        setData(res.data)
      } catch {
        setError('ไม่สามารถโหลดข้อมูลสินค้าได้ กรุณาตรวจสอบว่า Backend ทำงานอยู่')
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    sessionStorage.setItem(SEARCH_KEY, search)
    sessionStorage.setItem(CATEGORY_KEY, selectedCategory)
  }, [search, selectedCategory])

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  }, [favorites])

  const handleToggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  if (isLoading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 text-center">
        <p className="text-lg font-medium text-gray-600">กำลังโหลดข้อมูล...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
          <p className="font-semibold">เกิดข้อผิดพลาด</p>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      </main>
    )
  }

  const totalProducts = data.length
  const lowStockCount = data.filter(
    (p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD
  ).length
  const categoryNames = Array.from(new Set(data.map((p) => getCategoryName(p.category))))
  const categoryCount = categoryNames.length

  const filteredProducts = data.filter((product) => {
    const matchName = product.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory =
      selectedCategory === '' || getCategoryName(product.category) === selectedCategory
    return matchName && matchCategory
  })

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="จำนวนสินค้าทั้งหมด" value={totalProducts} color="blue" />
        <StatCard title="สินค้าใกล้หมด" value={lowStockCount} color="amber" />
        <StatCard title="หมวดหมู่ทั้งหมด" value={categoryCount} color="green" />
      </section>

      <section className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อสินค้า..."
          className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">ทุกหมวดหมู่</option>
          {categoryNames.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(product.id)}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </section>
    </main>
  )
}

export default HomePage