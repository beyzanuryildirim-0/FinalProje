
import { useEffect, useState } from 'react';
import { RenderProduct } from './RenderProduct';

export const Button = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
      {products.map((p) => (
        <RenderProduct 
          key={p.id} 
          oneProduct={p} 
          allProducts={products} 
        />
      ))}
    </div>
  );
};
