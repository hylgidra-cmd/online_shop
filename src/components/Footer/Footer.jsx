import React from 'react';
import styles from './Footer.module.scss';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.row}>
          
          {/* 1. Logotip va qisqacha ma'lumot */}
          <div className={styles.col}>
            <h2 className={styles.logo}>MyStore</h2>
            <p className={styles.text}>
              Siz uchun eng sifatli mahsulotlarni va eng qulay xizmatlarni taqdim etamiz.
            </p>
          </div>

          {/* 2. Kompaniya bo'limi */}
          <div className={styles.col}>
            <h4 className={styles.title}>Kompaniya</h4>
            <ul className={styles.list}>
              <li>Biz haqimizda</li>
              <li>Vakansiyalar</li>
              <li>Yangiliklar</li>
            </ul>
          </div>

          {/* 3. Mijozlar uchun */}
          <div className={styles.col}>
            <h4 className={styles.title}>Mijozlarga</h4>
            <ul className={styles.list}>
              <li>Aloqa</li>
              <li>Savol-javoblar</li>
              <li>Yetkazib berish</li>
            </ul>
          </div>

          {/* 4. Aloqa qismi (Sizning raqamingiz bilan) */}
          <div className={styles.col}>
            <h4 className={styles.title}>Bog'lanish</h4>
            <div className={styles.contactInfo}>
              <p>Telefon: <a href="tel:+998905772163">+998 90 577 21 63</a></p>
              <p>Manzil: Nukus shahar., Allayar Dosnazarov kochasi 34 uy</p>
            </div>
            <div className={styles.socials}>
              <span>Telegram</span>
              <span>Instagram</span>
            </div>
          </div>

        </div>

        <div className={styles.bottom}>
          <p>&copy; 2024 MyStore. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;