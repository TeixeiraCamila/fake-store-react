import { useState } from 'react'
import Button from '../../components/common/Button/Button'
import Dropdown from '../../components/common/Dropdown/Dropdown.tsx'
import BigButton from '../../components/common/BigButton/BigButton'
import Coupon from '../../components/common/Coupon/Coupon'
import Quantity from '../../components/common/Quantity/Quantity'
import Header from '../../components/layout/Header/Header'
import styles from './Components.module.css'
import { Armchair } from 'lucide-react'

const categories = [
  { value: 'womens-bags', label: 'Bolsas' },
  { value: 'womens-dresses', label: 'Vestidos' },
  { value: 'womens-jewellery', label: 'Joias' },
  { value: 'womens-shoes', label: 'Sapatos' },
  { value: 'womens-watches', label: 'Relógios' },
  { value: 'skin-care', label: 'Cuidados com a pele' },
]

const Components = () => {
  const [quantity, setQuantity] = useState(1)
  const [cartCount] = useState(3)
  return (
    <div className={styles.container}>
      <Header cartCount={cartCount} />
      <h1>Components Library</h1>

      <section className={styles.section}>
        <h2>Buttons</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h3>Property 1=Default</h3>
            <Button variant="default">Button</Button>
          </div>
          <div className={styles.item}>
            <h3>Property 1=hover</h3>
            <Button variant="hover">Button</Button>
          </div>
          <div className={styles.item}>
            <h3>Property 1=disabled</h3>
            <Button variant="disabled">Button</Button>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Big Buttons</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h3>Property 1=Default</h3>
            <BigButton>Big Button</BigButton>
          </div>
          <div className={styles.item}>
            <h3>Property 1=hover</h3>
            <BigButton icon={Armchair} className={styles.bigButtonHover}>
              Big Button
            </BigButton>
          </div>
          <div className={styles.item}>
            <h3>Property 1=disabled</h3>
            <BigButton disabled>Big Button</BigButton>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Dropdown</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h3>small</h3>
            <Dropdown variant="small" placeholder="Small" options={categories} />
          </div>
          <div className={styles.item}>
            <h3>medium</h3>
            <Dropdown variant="medium" label="Label" placeholder="Medium" options={categories} />
          </div>
          <div className={styles.item}>
            <h3>big</h3>
            <Dropdown variant="big" placeholder="Big" options={categories} />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Coupon</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h3>input</h3>
            <Coupon code="SAVE20" buttonText="Add code" />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Quantity</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h3>input</h3>
            <Quantity value={quantity} onChange={setQuantity} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Components
