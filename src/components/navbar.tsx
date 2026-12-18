import { Link } from 'react-router-dom'
const menus = ['หน้า','สินค้า','โปรโมชั่น','ติดต่อเรา'];

function Navbar() {
  return (
    <header className="bg-slate-900 text-white shadow">
      <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Com<span className="text-blue-400">Parts</span> Store
        </Link>
        <ul className="flex flex-wrap gap-2 text-sm">
          {menus.map((menu) => (
            <li key={menu}>
              <a
                href="#"
                className="rounded-md px-3 py-2 transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                {menu}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar