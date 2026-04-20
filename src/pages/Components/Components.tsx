import Button from '../../components/common/Button/Button'
import BigButton from '../../components/common/BigButton/BigButton'
import styles from './Components.module.css';
import { Armchair } from 'lucide-react';
const Components = () => {
  return (
    <div className={styles.container}>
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
            <BigButton icon={Armchair} className={styles.bigButtonHover}>Big Button</BigButton>
          </div>
          <div className={styles.item}>
            <h3>Property 1=disabled</h3>
            <BigButton disabled>Big Button</BigButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Components;
