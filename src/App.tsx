import Navbar from './components/navbar'
import ProductDetailPage from './pages/ProductDetailPage'
import ManagePage from './pages/ManagePage'
import HomePage from './pages/HomePage'
import { Route, Routes } from 'react-router-dom'


function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/products/:id' element={<ProductDetailPage/>} />
        <Route path='/manage' element={<ManagePage />} />
      </Routes>
    </div>
  )
}

export default App