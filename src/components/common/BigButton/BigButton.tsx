import { ShoppingCart, LucideIcon } from 'lucide-react'
import { ButtonHTMLAttributes } from 'react'
import styles from './BigButton.module.css'

interface BigButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon
  loading?: boolean
}

export const BigButton = ({
  children,
  icon: Icon = ShoppingCart,
  loading = false,
  disabled,
  className,
  ...props
}: BigButtonProps) => {
  const classes = [styles.button, disabled ? styles.disabled : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      <Icon size={24} className={styles.icon} />
      <span className={styles.label}>{loading ? '...' : children}</span>
    </button>
  )
}

export default BigButton
