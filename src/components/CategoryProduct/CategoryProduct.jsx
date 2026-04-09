import React, { useState, useEffect } from 'react';
import ProductList from '../Productlist/Productlist';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import style from './CategoryProduct.module.scss';

const CategoryProduct = () => {
  const [catePro, setCatPro] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams(); // Bu yerda id — tanlangan mahsulotning ID-si

  useEffect(() => {
    const fetchCategoryData = async () => {
      setLoading(true);
      try {
        // 1. Tanlangan mahsulotning kategoriyasini aniqlaymiz
        const productRes = await axios.get(`https://fakestoreapi.com/products/${id}`);
        const categoryName = productRes.data.category;

        // 2. O'sha kategoriya bo'yicha barcha mahsulotlarni olamiz
        const categoryRes = await axios.get(`https://fakestoreapi.com/products/category/${categoryName}`);
        setCatPro(categoryRes.data);
      } catch (error) {
        console.error("Kategoriyani yuklashda xatolik:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCategoryData();
  }, [id]); // ID o'zgarganda sahifa yangilanadi

  if (loading) return <div className={style.loader}>Yuklanmoqda...</div>;

  return (
    <div className={style.container}>
      <div className={style.productGrid}>
        {catePro.length > 0 ? (
          catePro.map((product) => (
            <ProductList pro={product} key={product.id} />
          ))
        ) : (
          <p>Mahsulotlar topilmadi.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryProduct;