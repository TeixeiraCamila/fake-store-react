import { useState } from 'react'
import styles from './Coupon.module.css'

interface CouponProps {
  code: string
  buttonText?: string
  onCopy?: (code: string) => void
}

export const Coupon = ({
  code,
  buttonText = 'Add code',
  onCopy,
}: CouponProps) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
    onCopy?.(code)
  }

  return (
    <div className={styles.coupon}>
      <input
        type="text"
        className={styles.input}
        value={code}
        readOnly
      />
      <button className={styles.button} onClick={handleCopy}>
        {copied ? 'Copied!' : buttonText}
      </button>
    </div>
  )
}

export default Coupon