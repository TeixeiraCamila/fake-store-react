import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../../../types'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
  onAddToCart?: () => void
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const discountedPrice = product.price * (1 - product.discountPercentage / 100)

  return (
    <div className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.imageLink}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.image}
        />
      </Link>
      
      <div className={styles.content}>
        <Link to={`/products/${product.id}`} className={styles.titleLink}>
          <h3 className={styles.title}>{product.title}</h3>
        </Link>
        
        <div className={styles.price}>
          <span className={styles.currentPrice}>
            ${discountedPrice.toFixed(2)}
          </span>
          {product.discountPercentage > 0 && (
            <span className={styles.originalPrice}>
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
        
        <button className={styles.addButton} onClick={onAddToCart}>
          <ShoppingCart size={18} />
          Add
        </button>
      </div>
    </div>
  )
}

export default ProductCard