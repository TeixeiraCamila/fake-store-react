import { useEffect, useState } from 'react'
import Header from '../../components/layout/Header/Header'
import ProductCard from '../../components/product/ProductCard/ProductCard'
import { productsApi } from '../../services/api'
import type { Product } from '../../types'
import styles from './Home.module.css'

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await productsApi.getAll(12)
        setProducts(data.products)
      } catch (err) {
        setError('Failed to load products')
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div className={styles.page}>
      <Header cartCount={cartCount} />
      
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>Discover the Best</h1>
          <p>Find the perfect products for you</p>
        </section>

        <section className={styles.products}>
          <h2>Featured Products</h2>
          
          {isLoading && <div className={styles.loading}>Loading...</div>}
          {error && <div className={styles.error}>{error}</div>}
          
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => setCartCount(prev => prev + 1)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home