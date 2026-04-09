import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBasket, Trash2, Heart, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Emty from '../../../components/Emty/Emty';
import { toggleFavorite } from '../../../store/favoriteSlice/favoriteSlice';
import { addToBasket } from '../../../store/basketSlice/basketSlice';
import style from './Favorite.module.scss';

const Favorite = () => {
    const favorite = useSelector((state) => state.favorite?.favorite || []);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <div className={style.favoriteContainer}>
            <div className={style.wrapper}>
                {/* Sahifa tepasi */}
                <div className={style.headerSection}>
                    <button className={style.backBtn} onClick={() => navigate(-1)}>
                        <ArrowLeft size={20} />
                        <span>Orqaga</span>
                    </button>
                    <div className={style.titleBox}>
                        <h1>Saralangan mahsulotlar</h1>
                        {favorite.length > 0 && <span className={style.badge}>{favorite.length} ta</span>}
                    </div>
                </div>

                {favorite.length ? (
                    <div className={style.mainGrid}>
                        {favorite.map((item) => (
                            <div key={item.id} className={style.productCard}>
                                {/* O'chirish tugmasi */}
                                <button 
                                    className={style.deleteBtn}
                                    onClick={() => dispatch(toggleFavorite(item))}
                                >
                                    <Trash2 size={18} />
                                </button>

                                <div className={style.imgContainer}>
                                    <img src={item.image} alt={item.title} />
                                </div>

                                <div className={style.details}>
                                    <h3 className={style.productName} title={item.title}>
                                        {item.title}
                                    </h3>
                                    
                                    <div className={style.priceAndAction}>
                                        <div className={style.priceGroup}>
                                            <span className={style.priceLabel}>Narxi:</span>
                                            <p className={style.priceValue}>{item.price} $</p>
                                        </div>
                                        
                                        <button 
                                            className={style.addToCart}
                                            onClick={() => dispatch(addToBasket(item))}
                                        >
                                            <ShoppingBasket size={18} />
                                            <span>Savatga</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className={style.emptyState}>
                        <div className={style.iconCircle}>
                            <Heart size={60} strokeWidth={1.5} color="#7000ff" />
                        </div>
                        <h2>Hozircha sevimli mahsulotlar yo'q</h2>
                        <p>Sizga yoqqan mahsulotlarni keyinchalik oson topish uchun yurakcha belgisini bosing.</p>
                        <button className={style.shopNow} onClick={() => navigate('/')}>
                            Asosiy sahifaga qaytish
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Favorite;