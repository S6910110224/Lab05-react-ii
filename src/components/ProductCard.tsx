import { Link } from 'react-router-dom'
import { getCategoryName, type Product } from '../types/product'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  const inStock = product.stock > 0

  return (
    <article className="flex flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {getCategoryName(product.category)}
        </span>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="rounded-full px-2 py-1 text-sm transition hover:bg-gray-100"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>

      <Link to={`/products/${product.id}`} className="hover:text-blue-600">
        <h3 className="mt-1 text-lg font-semibold text-gray-900 hover:text-blue-600">
          {product.name}
        </h3>
      </Link>

      <p className="mt-3 text-2xl font-bold text-gray-800">
        ฿{product.price.toLocaleString('th-TH')}
      </p>
      <p className="mt-1 text-sm text-gray-500">คงเหลือ {product.stock} ชิ้น</p>

      {/* Conditional Rendering: stock > 0 ป้ายเขียว, stock === 0 ป้ายแดง */}
      <div className="mt-3">
        {inStock ? (
          <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            พร้อมขาย
          </span>
        ) : (
          <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            สินค้าหมด
          </span>
        )}
      </div>

      <div className="mt-auto pt-4">
        <button
          type="button"
          disabled={!inStock}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {inStock ? 'เพิ่มลงตะกร้า' : 'รอสินค้าเข้า'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard