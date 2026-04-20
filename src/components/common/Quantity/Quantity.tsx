import styles from './Quantity.module.css'

interface QuantityProps {
  value: number
  onChange?: (value: number) => void
  min?: number
  max?: number
}

export const Quantity = ({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantityProps) => {
  const decrement = () => {
    if (value > min) {
      onChange?.(value - 1)
    }
  }

  const increment = () => {
    if (value < max) {
      onChange?.(value + 1)
    }
  }

  return (
    <div className={styles.quantity}>
      <span className={styles.label}>Quantity</span>
      <div className={styles.input}>
        <button 
          className={styles.button} 
          onClick={decrement}
          disabled={value <= min}
        >
          -
        </button>
        <span className={styles.value}>{value}</span>
        <button 
          className={styles.button} 
          onClick={increment}
          disabled={value >= max}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default Quantity