import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import styles from './Dropdown.module.css'

interface DropdownOption {
  value: string
  label: string
}

interface DropdownProps {
  variant?: 'small' | 'medium' | 'big'
  label?: string
  placeholder?: string
  options?: DropdownOption[]
  onChange?: (option: DropdownOption) => void
}

export const Dropdown = ({
  variant = 'medium',
  label,
  placeholder = 'Placeholder',
  options = [],
  onChange,
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState<DropdownOption | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (option: DropdownOption) => {
    setSelected(option)
    setIsOpen(false)
    onChange?.(option)
  }

  return (
    <div className={`${styles.dropdown} ${styles[variant]}`} ref={dropdownRef}>
      {label && <span className={styles.label}>{label}</span>}
      <div 
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={styles.placeholder}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown 
          size={16} 
          className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`} 
        />
      </div>
      {isOpen && options.length > 0 && (
        <div className={styles.menu}>
          {options.map((option, index) => (
            <div
              key={index}
              className={`${styles.option} ${selected?.value === option.value ? styles.optionSelected : ''}`}
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dropdown