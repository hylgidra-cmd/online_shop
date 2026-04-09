import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import style from './Category.module.scss';


const Category = () => {
  const [categories, setCategories] = useState([]);
  const GetCategory = async () => {
    try {
      const res = await axios.get('https://fakestoreapi.com/products');
      setCategories(res.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    GetCategory();
  }, [])
  return (
    <ul className={style.category}>
      {categories.map((c) => (
        <li key={c.id}>
         <Link to={`/category/${c.id}`}>{c.category}</Link>
        </li>
      ))}
    </ul>
  )
}

export default Category