import { useState,useEffect } from "react";

function Products({ searchQuery, setSearchQuery }) {

  const [product, setproduct] = useState([])

  useEffect(() => {
    fetch('https://aitsbackend-w6or.onrender.com/products')
      .then(response => response.json())
      .then(data => setproduct(data));

  }, [])

  // Clear search when navigating away
  useEffect(() => {
    return () => setSearchQuery('')
  }, [setSearchQuery])

  // Filter products based on search query
  const filteredProducts = searchQuery.trim() 
    ? product.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : product

  return (
    <>
     
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4'>
        {
          filteredProducts.length > 0 ? (
            filteredProducts.map((p) => {
              return (
                <div key={p.id} className='bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300'>
                  <img className="h-48 w-full object-cover" src={p.image} alt={p.title} />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 truncate">{p.title}</h3>
                    <p className="text-gray-600 mt-2">${p.price}</p>
                  </div>
                </div>
              )
            })
          ) : (
            <p className='text-xl text-gray-500 col-span-full text-center'>{searchQuery ? 'No products found matching your search' : 'Loading products...'}</p>
          )
        }
      </div>

    </>
  )
}

export default Products
