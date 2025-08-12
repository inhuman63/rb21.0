
import ProductsLayout from '../ProductsLayout';

export async function generateStaticParams() {
  return [
    { category: 'women' },
  ];
}

export default function WomenProductsPage() {
  const subcategories = [
    'Tops',
    'Bottoms'
  ];

  const products = [
    { id: 1, name: 'Elegant Blouse Top', category: 'Tops' },
    { id: 2, name: 'Skinny Jeans Bottom', category: 'Bottoms' },
    { id: 3, name: 'Floral Print Top', category: 'Tops' },
    { id: 4, name: 'High Waist Bottom', category: 'Bottoms' },
    { id: 5, name: 'Silk Camisole Top', category: 'Tops' },
    { id: 6, name: 'Wide Leg Bottom', category: 'Bottoms' },
    { id: 7, name: 'Wrap Style Top', category: 'Tops' },
    { id: 8, name: 'Pencil Skirt Bottom', category: 'Bottoms' },
    { id: 9, name: 'Off-Shoulder Top', category: 'Tops' },
    { id: 10, name: 'Palazzo Bottom', category: 'Bottoms' },
    { id: 11, name: 'Peplum Top', category: 'Tops' },
    { id: 12, name: 'A-Line Bottom', category: 'Bottoms' },
    { id: 13, name: 'Crop Top', category: 'Tops' },
    { id: 14, name: 'Midi Skirt Bottom', category: 'Bottoms' },
    { id: 15, name: 'Tunic Top', category: 'Tops' },
    { id: 16, name: 'Straight Leg Bottom', category: 'Bottoms' },
    { id: 17, name: 'Button-Down Top', category: 'Tops' },
    { id: 18, name: 'Flare Bottom', category: 'Bottoms' },
    { id: 19, name: 'Tank Top', category: 'Tops' },
    { id: 20, name: 'Culottes Bottom', category: 'Bottoms' }
  ];

  return (
    <ProductsLayout 
      category="Women"
      subcategories={subcategories}
      products={products}
      totalPages={1}
    />
  );
}
