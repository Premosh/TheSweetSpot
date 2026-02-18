import React from 'react'
import { useState } from 'react'
import ProductCard from '../src/components/ProductCard.jsx'
import NavBar from '../src/components/NavBar'
import './Home.css'

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Products')
  const [sortBy, setSortBy] = useState('featured')

  const [products] = useState([
    {
      id: 1,
      image: "/src/assets/chocolate-truffle-box.jpg",
      category: "Chocolates",
      isBestSeller: true,
      popularity: 5,
      name: "Chocolate Truffle Box",
      price: "NRs. 1,080.00",
      priceValue: 1080,
      description: "Assorted rich chocolate truffles"
    },
    {
      id: 2,
      image: "https://via.placeholder.com/300x300?text=Strawberry+Macarons",
      category: "Cookies",
      isBestSeller: false,
      popularity: 4,
      name: "Strawberry Macarons",
      price: "NRs. 405.00",
      priceValue: 405,
      description: "Crisp shells, soft center"
    },
    {
      id: 3,
      image: "https://via.placeholder.com/300x300?text=Honey+Cookies",
      category: "Cookies",
      isBestSeller: false,
      popularity: 3,
      name: "Honey Cookies",
      price: "NRs. 162.00",
      priceValue: 162,
      description: "Crunchy with honey glaze"
    },
    {
      id: 4,
      image: "https://via.placeholder.com/300x300?text=Dark+Chocolate+Bark",
      category: "Chocolates",
      isBestSeller: false,
      popularity: 2,
      name: "Dark Chocolate Bark",
      price: "NRs. 675.00",
      priceValue: 675,
      description: "Sea salt and almond bark"
    }
  ])

  const categories = [
    { name: 'All Products', count: products.length },
    { name: 'Cakes', count: products.filter(p => p.category === 'Cakes').length },
    { name: 'Candies', count: products.filter(p => p.category === 'Candies').length },
    { name: 'Chocolates', count: products.filter(p => p.category === 'Chocolates').length },
    { name: 'Cookies', count: products.filter(p => p.category === 'Cookies').length },
    { name: 'Pastries', count: products.filter(p => p.category === 'Pastries').length }
  ]

  const filteredProducts = selectedCategory === 'All Products' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  const getSortedProducts = () => {
    const sorted = [...filteredProducts]
    
    switch(sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.priceValue - b.priceValue)
      case 'price-high':
        return sorted.sort((a, b) => b.priceValue - a.priceValue)
      case 'popular':
        return sorted.sort((a, b) => b.popularity - a.popularity)
      case 'featured':
      default:
        return sorted.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
    }
  }

  const sortedProducts = getSortedProducts()

  const handleAddToCart = (item) => {
    console.log('Added to cart:', item)
  }

  const handleToggleFavorite = (productId, liked) => {
    console.log(`Product ${productId} favorite toggled:`, liked)
  }

  return (
    <>
      <NavBar />
      <div className="products-container">
        <h2 className="products-title">Our Sweets</h2>
        
        {/* Filters and Sorting Section */}
        <div className="filters-wrapper">
          {/* Categories Section */}
          <div className="categories-section">
            <div className="categories-container">
              {categories.map((category) => (
                <button
                  key={category.name}
                  className={`category-btn ${selectedCategory === category.name ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Sorting Section */}
          <div className="sorting-section">
            <label htmlFor="sort-select" className="sort-label">Sort by:</label>
            <select 
              id="sort-select"
              className="sort-select" 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        <div className="products-grid">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              category={product.category}
              isBestSeller={product.isBestSeller}
              name={product.name}
              price={product.price}
              description={product.description}
              onAddToCart={handleAddToCart}
              onToggleFavorite={(liked) => handleToggleFavorite(product.id, liked)}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default Home