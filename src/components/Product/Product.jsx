import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom'; // URLni kuzatish uchun
import ProductList from '../Productlist/Productlist';
import axios from 'axios';
import style from './Products.module.scss';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    
    // URL-dagi ?search=... qismini o'qish uchun
    const location = useLocation();

    // 1. Ma'lumotlarni API-dan olish
    useEffect(() => {
        const getProduct = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products');
                setProducts(response.data);
                setFilteredProducts(response.data); // Boshida hamma mahsulotlarni ko'rsatamiz
            } catch (error) {
                console.error(error);
            }
        };
        getProduct();
    }, []);

    // 2. Qidiruv so'zi o'zgarganda mahsulotlarni filtrlash
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const searchWord = queryParams.get('search') || "";

        if (searchWord.trim() === "") {
            setFilteredProducts(products); // Qidiruv bo'sh bo'lsa hammasini ko'rsat
        } else {
            const filtered = products.filter((product) =>
                product.title.toLowerCase().includes(searchWord.toLowerCase())
            );
            setFilteredProducts(filtered);
        }
    }, [location.search, products]); // URL o'zgarganda yoki mahsulotlar kelganda ishlaydi

    return (
        <div className={style.container}>
            <div className={style.productsGrid}>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <ProductList pro={product} key={product.id} />
                    ))
                ) : (
                    <div className={style.notFound}>
                        <h2>Hech qanday mahsulot topilmadi :</h2>
                        <p>Boshqa so'z bilan qidirib ko'ring.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Products;