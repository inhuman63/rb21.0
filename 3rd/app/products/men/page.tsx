
import ProductsLayout from '../ProductsLayout';

export async function generateStaticParams() {
  return [
    { category: 'men' },
  ];
}

export default function MenProductsPage() {
  const subcategories = [
    'T-Shirt',
    'Polo',
    'Bottom',
    'Shirts',
    'Sweat Shirts',
    'Trousers',
    'Sweaters',
    'Jacket'
  ];

  const products = [
    { id: 1, name: 'Classic Cotton T-Shirt', category: 'T-Shirt' },
    { id: 2, name: 'Premium Polo Shirt', category: 'Polo' },
    { id: 3, name: 'Formal Dress Shirt', category: 'Shirts' },
    { id: 4, name: 'Casual Denim Bottom', category: 'Bottom' },
    { id: 5, name: 'Comfort Sweat Shirt', category: 'Sweat Shirts' },
    { id: 6, name: 'Business Trousers', category: 'Trousers' },
    { id: 7, name: 'Wool Blend Sweater', category: 'Sweaters' },
    { id: 8, name: 'Winter Jacket', category: 'Jacket' },
    { id: 9, name: 'Graphic Print Tee', category: 'T-Shirt' },
    { id: 10, name: 'Sports Polo', category: 'Polo' },
    { id: 11, name: 'Oxford Dress Shirt', category: 'Shirts' },
    { id: 12, name: 'Chino Bottom', category: 'Bottom' },
    { id: 13, name: 'Hoodie Sweat Shirt', category: 'Sweat Shirts' },
    { id: 14, name: 'Slim Fit Trousers', category: 'Trousers' },
    { id: 15, name: 'Cardigan Sweater', category: 'Sweaters' },
    { id: 16, name: 'Bomber Jacket', category: 'Jacket' },
    { id: 17, name: 'V-Neck T-Shirt', category: 'T-Shirt' },
    { id: 18, name: 'Mesh Polo Shirt', category: 'Polo' },
    { id: 19, name: 'Flannel Shirt', category: 'Shirts' },
    { id: 20, name: 'Cargo Bottom', category: 'Bottom' },
    { id: 21, name: 'Zip-Up Sweat Shirt', category: 'Sweat Shirts' },
    { id: 22, name: 'Pleated Trousers', category: 'Trousers' },
    { id: 23, name: 'Pullover Sweater', category: 'Sweaters' },
    { id: 24, name: 'Leather Jacket', category: 'Jacket' }
  ];

  return (
    <ProductsLayout 
      category="Men"
      subcategories={subcategories}
      products={products}
      totalPages={3}
    />
  );
}
