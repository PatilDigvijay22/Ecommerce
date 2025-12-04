import React, { useState, useEffect } from "react";
import { fetchProducts } from "../api/fetchProduct";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

const ProductListing = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const selectCategory = (category) => {
    setActiveCategory(category);
    if (category === "All") {
      setProducts(allProducts);
    } else {
      const filteredProducts = allProducts.filter(
        (product) => product.category === category
      );
      setProducts(filteredProducts);
    }
  };

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        const response = await fetchProducts();
        setAllProducts(response.data);
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  const categories = ["All", "Electronics", "Clothing", "Books", "Home"];

  return (
    <>
      <div className="min-h-screen bg-white">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold  bg-clip-text ">
              Discover Amazing Products
            </h1>
          </div>

          {/* Enhanced Category Filter */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-center mb-8 text-gray-800">
              Shop Category
            </h2>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => selectCategory(cat)}
                  className={`px-8 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-sm
                    ${
                      activeCategory === cat
                        ? "bg-gradient-to-r from-primary to-purple-600 text-white shadow-lg shadow-primary/30"
                        : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-primary/30 hover:shadow-md"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Count */}
          <div className="flex justify-between items-center mb-8">
            {/* <p className="text-gray-600">
              Showing <span className="font-bold text-primary">{products.length}</span> products
              {activeCategory !== "All" && (
                <span> in <span className="font-bold text-primary">{activeCategory}</span></span>
              )}
            </p> */}
            {activeCategory !== "All" && (
              <button
                onClick={() => selectCategory("All")}
                className="text-primary hover:text-purple-700 font-medium flex items-center gap-2"
              >
                {/* <span>Clear filter</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg> */}
              </button>
            )}
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex justify-center items-center min-h-[400px]">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-primary rounded-full animate-spin" style={{ animationDelay: '0.1s' }}></div>
              </div>
            </div>
          ) : (
            /* Enhanced Product Grid */
            products.length > 0 ? (
              <>
                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
                
                {/* Grid Pattern Divider */}
                <div className="mt-16 relative">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-gray-300/50"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 bg-white text-sm text-gray-500">
                      {products.length} products found
                    </span>
                  </div>
                </div>
              </>
            ) : (
              /* Enhanced Empty State */
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                    No products found
                  </h3>
                  <p className="text-gray-500 mb-6">
                    {activeCategory !== "All" 
                      ? `We couldn't find any products in the "${activeCategory}" category.`
                      : "Our products are currently being updated. Please check back soon!"}
                  </p>
                  {activeCategory !== "All" && (
                    <button
                      onClick={() => selectCategory("All")}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-shadow duration-300"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
                      </svg>
                      View All Products
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </section>
      </div>
    </>
  );
};

export default ProductListing;