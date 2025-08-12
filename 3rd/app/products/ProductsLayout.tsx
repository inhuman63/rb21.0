
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

interface Product {
  id: number;
  name: string;
  category: string;
}

interface ProductsLayoutProps {
  category: string;
  subcategories: string[];
  products: Product[];
  totalPages: number;
}

export default function ProductsLayout({ category, subcategories, products, totalPages }: ProductsLayoutProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const productsPerPage = 20;

  useEffect(() => {
    const filtered = selectedSubcategory === 'All' 
      ? products 
      : products.filter(product => product.category === selectedSubcategory);
    
    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [selectedSubcategory, products]);

  const getCurrentPageProducts = () => {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    
    if (category === 'Men' && currentPage === 3) {
      return filteredProducts.slice(startIndex, startIndex + 4);
    }
    
    return filteredProducts.slice(startIndex, endIndex);
  };

  const handlePageChange = (page: number) => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsLoading(false);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }, 500);
  };

  const generateImageUrl = (productId: number) => {
    const categoryLower = category.toLowerCase();
    return `https://readdy.ai/api/search-image?query=professional ${categoryLower} clothing garment fashion model wearing ${filteredProducts.find(p => p.id === productId)?.name} high quality product photography white background commercial style&width=400&height=500&seq=${categoryLower}-${productId}&orientation=portrait`;
  };

  return (
    <>
      <Header />
      
      <main className="min-h-screen bg-white">
        {/* Breadcrumb */}
        <div className="bg-gray-50 py-4">
          <div className="max-w-7xl mx-auto px-6">
            <nav className="flex items-center space-x-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-blue-600 cursor-pointer">Home</Link>
              <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center"></i>
              <span className="text-gray-400">Products</span>
              <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center"></i>
              <span className="text-blue-600 font-medium">{category}</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{category} Collection</h1>
            <p className="text-gray-600">Discover our premium {category.toLowerCase()} garments crafted with excellence</p>
          </div>

          {/* Subcategory Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedSubcategory('All')}
                className={`px-4 py-2 rounded-full whitespace-nowrap cursor-pointer transition-colors ${
                  selectedSubcategory === 'All' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Products
              </button>
              {subcategories.map((subcategory) => (
                <button
                  key={subcategory}
                  onClick={() => setSelectedSubcategory(subcategory)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap cursor-pointer transition-colors ${
                    selectedSubcategory === subcategory 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {subcategory}
                </button>
              ))}
            </div>
          </div>

          {/* Loading Spinner */}
          {isLoading && (
            <div className="flex justify-center items-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}

          {/* Products Grid */}
          {!isLoading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
              {getCurrentPageProducts().map((product) => (
                <div 
                  key={product.id} 
                  className="group bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-gray-50">
                    <img
                      src={generateImageUrl(product.id)}
                      alt={product.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-3">{product.category}</p>
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {!isLoading && filteredProducts.length > productsPerPage && (
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                  currentPage === 1 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center mr-2"></i>
                Previous
              </button>
              
              <div className="flex items-center space-x-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-10 h-10 rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                      currentPage === page 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                  currentPage === totalPages 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Next
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center ml-2"></i>
              </button>
            </div>
          )}

          {/* No Products Message */}
          {!isLoading && getCurrentPageProducts().length === 0 && (
            <div className="text-center py-16">
              <i className="ri-shopping-bag-line w-16 h-16 flex items-center justify-center mx-auto text-gray-300 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500">Try selecting a different category or check back later.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
