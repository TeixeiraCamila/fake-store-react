import styles from './Components.module.css';

const Components = () => {
  return (
    <div className={styles.container}>
      <h1>Components Library</h1>

      <section className={styles.section}>
        <h2>Buttons</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h3>Primary</h3>
            <button className={styles.btnPrimary}>Button</button>
          </div>
          <div className={styles.item}>
            <h3>Secondary</h3>
            <button className={styles.btnSecondary}>Button</button>
          </div>
          <div className={styles.item}>
            <h3>Outline</h3>
            <button className={styles.btnOutline}>Button</button>
          </div>
          <div className={styles.item}>
            <h3>Disabled</h3>
            <button className={styles.btnPrimary} disabled>Button</button>
          </div>
          <div className={styles.item}>
            <h3>Loading</h3>
            <button className={styles.btnPrimary} disabled>Loading...</button>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Inputs</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h3>Default</h3>
            <input type="text" className={styles.input} placeholder="Placeholder" />
          </div>
          <div className={styles.item}>
            <h3>With Label</h3>
            <div className={styles.inputGroup}>
              <label>Label</label>
              <input type="text" className={styles.input} placeholder="Placeholder" />
            </div>
          </div>
          <div className={styles.item}>
            <h3>Error</h3>
            <input type="text" className={`${styles.input} ${styles.inputError}`} placeholder="Error" />
            <span className={styles.error}>Error message</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Rating</h2>
        <div className={styles.grid}>
          <div className={styles.item}>
            <h3>4.5 Stars</h3>
            <div className={styles.rating}>★★★★☆</div>
          </div>
          <div className={styles.item}>
            <h3>5 Stars</h3>
            <div className={styles.rating}>★★★★★</div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Card</h2>
        <div className={styles.card}>
          <div className={styles.cardImage}></div>
          <div className={styles.cardContent}>
            <h3>Product Title</h3>
            <p>$99.99</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Components;