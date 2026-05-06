import {Link, useNavigate} from "react-router-dom"
import { useState } from "react"

function Header({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSearch(searchQuery)
      navigate('/products')
      setSearchQuery('')
    }
  }

  return (
   <>
   <div className="flex justify-center gap-10 p-4 bg-gray-100 shadow-md">
    <img className="animate-spin h-10 w-10" src="/favicon.svg" alt="logo" />
    <nav className='flex items-center gap-8 text-lg'>
      <Link to={'/'} className="text-gray-700 hover:text-blue-500 transition-colors">Home</Link>
      <Link to={'/products'} className="text-gray-700 hover:text-blue-500 transition-colors">Products</Link>
      <Link to={'/about'} className="text-gray-700 hover:text-blue-500 transition-colors">About</Link>
      <Link to={'/signup'} className="text-gray-700 hover:text-blue-500 transition-colors">Signup</Link>
      
      <form onSubmit={handleSearch} className='flex items-center gap-2'>
        <input 
          className='rounded-md border-gray-300 border p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent'   
          type="text" 
          placeholder="Search..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type='submit' className='bg-blue-500 text-white font-bold rounded-md p-2 hover:bg-blue-600 transition-colors'>Search</button>
      </form>
    </nav>
   </div>
   </>
  )
}

export default Header