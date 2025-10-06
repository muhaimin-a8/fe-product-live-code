'use client';
import {useCallback, useEffect, useState} from "react";

const HOST = 'http://localhost:3001/products';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(HOST).then(async res => {
      const json = await res.json();
      setProducts(json.data);
    });
  }, []);
  return (
    <div className="font-sans min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className='flex'>
        {products && products.map((product) => (
          <div key={product.id} className='bg-amber-300 p-5 border-amber-50 rounded-xl shadow-2xl'>
            <p className='text-2xl font-bold'>{product.name}</p>
            <p>Price: Rp. {product.price}</p>
            <p>Stock: {product.stock}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
