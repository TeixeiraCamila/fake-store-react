import { useState } from 'react'
import { ShoppingCart, User, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import styles from './Header.module.css'

interface HeaderProps {
  cartCount?: number
  isLoggedIn?: boolean
}

interface CategoryGroup {
  name: string
  slug: string
  subcategories: { name: string; slug: string }[]
}

const categoryGroups: CategoryGroup[] = [
  {
    name: 'Men',
    slug: 'mens',
    subcategories: [
      { name: 'Shirts', slug: 'mens-shirts' },
      { name: 'Shoes', slug: 'mens-shoes' },
      { name: 'Watches', slug: 'mens-watches' },
    ],
  },
  {
    name: 'Women',
    slug: 'womens',
    subcategories: [
      { name: 'Bags', slug: 'womens-bags' },
      { name: 'Dresses', slug: 'womens-dresses' },
      { name: 'Jewellery', slug: 'womens-jewellery' },
      { name: 'Shoes', slug: 'womens-shoes' },
      { name: 'Watches', slug: 'womens-watches' },
    ],
  },
  {
    name: 'Skin Care',
    slug: 'skin-care',
    subcategories: [],
  },
]

export const Header = ({ cartCount = 0, isLoggedIn }: HeaderProps) => {
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>f</span>
          <span className={styles.logoText}>FakeStore</span>
        </Link>

        <nav className={styles.nav}>
          {categoryGroups.map((group) => (
            <div
              key={group.slug}
              className={styles.navItem}
              onMouseEnter={() => group.subcategories.length > 0 && setHoveredGroup(group.slug)}
              onMouseLeave={() => setHoveredGroup(null)}
            >
              <Link
                to={`/category/${group.slug}`}
                className={styles.navLink}
              >
                {group.name}
                {group.subcategories.length > 0 && (
                  <ChevronDown size={14} className={styles.chevron} />
                )}
              </Link>
            </div>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/cart" className={styles.cartButton}>
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className={styles.cartCount}>{cartCount}</span>
            )}
          </Link>

          <Link
            to={isLoggedIn ? '/profile' : '/login'}
            className={styles.profileButton}
          >
            <User size={24} />
          </Link>
        </div>
      </div>

      {hoveredGroup && (() => {
        const group = categoryGroups.find(g => g.slug === hoveredGroup)
        return group && group.subcategories.length > 0
      })() && (
        <div 
          className={styles.dropdownFullWidth}
          onMouseEnter={() => setHoveredGroup(hoveredGroup)}
          onMouseLeave={() => setHoveredGroup(null)}
        >
          <div className={styles.dropdownContent}>
            {(categoryGroups
              .find(g => g.slug === hoveredGroup) || { subcategories: [] })
              .subcategories.map((sub) => (
                <Link
                  key={sub.slug}
                  to={`/category/${sub.slug}`}
                  className={styles.dropdownItem}
                >
                  {sub.name}
                </Link>
              ))}
          </div>
        </div>
      )}

      <div className={styles.divider} />
    </header>
  )
}

export default Header