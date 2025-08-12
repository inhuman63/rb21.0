
import ProductsLayout from '../ProductsLayout';

export async function generateStaticParams() {
  return [
    { category: 'kid' },
  ];
}

export default function KidProductsPage() {
  const subcategories = [
    'T-Shirts',
    'Tops',
    'Sweaters & Sweatshirts',
    'Trouser',
    'Jeans',
    'Shorts'
  ];

  const products = [
    { id: 1, name: 'Cartoon Print T-Shirt', category: 'T-Shirts' },
    { id: 2, name: 'Colorful Tank Top', category: 'Tops' },
    { id: 3, name: 'Cozy Sweater', category: 'Sweaters & Sweatshirts' },
    { id: 4, name: 'School Trouser', category: 'Trouser' },
    { id: 5, name: 'Stretch Jeans', category: 'Jeans' },
    { id: 6, name: 'Summer Shorts', category: 'Shorts' },
    { id: 7, name: 'Striped T-Shirt', category: 'T-Shirts' },
    { id: 8, name: 'Princess Top', category: 'Tops' },
    { id: 9, name: 'Zip Hoodie Sweatshirt', category: 'Sweaters & Sweatshirts' },
    { id: 10, name: 'Formal Trouser', category: 'Trouser' },
    { id: 11, name: 'Skinny Jeans', category: 'Jeans' },
    { id: 12, name: 'Athletic Shorts', category: 'Shorts' },
    { id: 13, name: 'Animal Print T-Shirt', category: 'T-Shirts' },
    { id: 14, name: 'Frilly Top', category: 'Tops' },
    { id: 15, name: 'Knit Sweater', category: 'Sweaters & Sweatshirts' },
    { id: 16, name: 'Cargo Trouser', category: 'Trouser' },
    { id: 17, name: 'Distressed Jeans', category: 'Jeans' },
    { id: 18, name: 'Board Shorts', category: 'Shorts' },
    { id: 19, name: 'Long Sleeve T-Shirt', category: 'T-Shirts' },
    { id: 20, name: 'Embroidered Top', category: 'Tops' }
  ];

  return (
    <ProductsLayout 
      category="Kid"
      subcategories={subcategories}
      products={products}
      totalPages={1}
    />
  );
}
