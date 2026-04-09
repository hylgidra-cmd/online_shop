import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Layers, ArrowRight } from 'lucide-react';
import style from './Category.module.scss';

const Category = () => {
  const [cats, setCats] = useState([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products/categories')
      .then(res => setCats(res.data));
  }, []);

  return (
    <div className={style.container}>
      <h1>Mahsulot Kategoriyalari</h1>
      <div className={style.grid}>
        {cats.map((c, i) => (
          <div key={i} className={style.catBox}>
            <div className={style.icon}><Layers /></div>
            <div className={style.txt}>
              <h3>{c.toUpperCase()}</h3>
              <p>Barcha mahsulotlarni ko'rish</p>
            </div>
            <ArrowRight className={style.arrow} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;