import React from 'react';
import { ShoppingBasket, Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import style from "./Productlist.module.scss";
import { addToBasket } from '../../store/basketSlice/basketSlice';
import { toggleFavorite } from '../../store/favoriteSlice/favoriteSlice';

const ProductList = ({ pro }) => {
    const dispatch = useDispatch();
    
    // Sevimlilar ro'yxatida borligini tekshirish
    const favorites = useSelector((state) => state.favorite?.favorite || []);
    const isFavorite = favorites.some((item) => item.id === pro.id);

    return (
        <div className={style.productCard}>
            {/* Yurakcha tugmasi */}
            <div 
                className={`${style.favoriteBtn} ${isFavorite ? style.active : ''}`} 
                onClick={() => dispatch(toggleFavorite(pro))}
            >
                <Heart size={20} fill={isFavorite ? "#7000ff" : "none"} />
            </div>

            <div className={style.cardImage}>
                <img src={pro?.image} alt={pro?.title} />
            </div>

            <div className={style.cardInfo}>
                <h3 title={pro?.title}>{pro?.title}</h3>
                <p className={style.price}>{pro?.price} $</p>

                <div className={style.actionBox}>
                    <button className={style.button} onClick={() => dispatch(addToBasket(pro))}>
                        Savatga qo‘shish
                    </button>
                    <div className={style.cartIcon} onClick={() => dispatch(addToBasket(pro))}>
                        <ShoppingBasket size={20} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductList;