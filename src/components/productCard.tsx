'use client'; 

import { useState, useEffect } from 'react';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
   
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error('Failed to fetch');
        
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); 

  if (loading) return <div className="p-10 text-center">Loading products...</div>;
  if (error) return <div className="p-10 text-red-500">Error: {error}</div>;


  return (
    <main className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10">Marketplace</h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center">
            <div className="h-40 w-full mb-4 flex items-center justify-center">
              <img 
                src={product.image} 
                alt={product.title} 
                className="max-h-full object-contain" 
              />
            </div>
            <h2 className="text-sm font-bold text-gray-800 line-clamp-2 text-center h-10">
              {product.title}
            </h2>
            <p className="text-blue-600 font-bold mt-2">${product.price}</p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </main>
  );