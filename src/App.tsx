import Navbar from './components/navbar'
import ProductCard from './components/ProductCard'
import StatCard from './components/StatCard'
import { products } from './data/products'

const LOW_STOCK_THRESHOLD = 5 // เหลือ 1-5 ชิ้น = ใกล้หมด

function App() {
  // คำนวณจากข้อมูลจริง ห้ามพิมพ์ตัวเลขตายตัว
  const totalProducts = products.length

  const lowStockCount = products.filter(
    (p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD
  ).length

  const categoryCount = new Set(products.map((p) => p.category)).size

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard title="จำนวนสินค้าทั้งหมด" value={totalProducts} color="blue" />
          <StatCard title="สินค้าใกล้หมด" value={lowStockCount} color="amber" />
          <StatCard title="หมวดหมู่ทั้งหมด" value={categoryCount} color="green" />
        </section>

        <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>
    </div>
  )
}

export default App