import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { deleteAll, deleteItem, increaseQuantity, decreaseQuantity } from '../../../store/basketSlice/basketSlice';
import style from './Basket.module.scss';
import { motion, AnimatePresence } from 'framer-motion';

const Basket = () => {
    const basket = useSelector((state) => state.basket?.basket || []);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Jami narx va mahsulotlar sonini hisoblash
    const totalPrice = basket.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
    const totalItems = basket.reduce((acc, item) => acc + (item.quantity || 1), 0);

    // Rasmiylashtirish sahifasiga o'tish
    const handleGoToCheckout = () => {
        if (basket.length > 0) {
            navigate('/checkout');
        }
    };

    return (
        <div className={style.basketWrapper}>
            <div className={style.container}>
                <h1 className={style.basketTitle}>Savatcha</h1>

                {basket.length ? (
                    <div className={style.basketContent}>
                        {/* CHAP TARAF: Mahsulotlar ro'yxati */}
                        <div className={style.basketLeft}>
                            <div className={style.basketHeader}>
                                <p className={style.basketCount}>Savatda {totalItems} ta mahsulot bor</p>
                                <button onClick={() => dispatch(deleteAll())} className={style.basketClearBtn}>
                                    Savatni tozalash
                                </button>
                            </div>
                            
                            <div className={style.basketList}>
                                <AnimatePresence>
                                    {basket.map((item) => (
                                        <motion.div 
                                            key={item.id} 
                                            layout
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className={style.basketItem}
                                        >
                                            <div className={style.itemImage}>
                                                <img src={item?.image} alt={item?.title} />
                                            </div>

                                            <div className={style.itemDetails}>
                                                <h3 className={style.itemTitle}>{item?.title}</h3>
                                                <div className={style.itemBottom}>
                                                    <div className={style.counter}>
                                                        <button 
                                                            disabled={item.quantity <= 1}
                                                            onClick={() => dispatch(decreaseQuantity(item.id))}
                                                            className={style.countBtn}
                                                        >
                                                            <Minus size={16} />
                                                        </button>
                                                        <span className={style.countNumber}>{item.quantity || 1}</span>
                                                        <button 
                                                            onClick={() => dispatch(increaseQuantity(item.id))}
                                                            className={style.countBtn}
                                                        >
                                                            <Plus size={16} />
                                                        </button>
                                                    </div>
                                                    <p className={style.itemPrice}>
                                                        {(item?.price * (item.quantity || 1)).toFixed(2)} $
                                                    </p>
                                                    <button className={style.deleteBtn} onClick={() => dispatch(deleteItem(item.id))}>
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* O'NG TARAF: Xulosa va o'tish tugmasi */}
                        <div className={style.basketSummary}>
                            <h3 className={style.summaryTitle}>Buyurtma xulosasi</h3>
                            <div className={style.summaryRow}>
                                <span>Mahsulotlar soni:</span>
                                <span>{totalItems} ta</span>
                            </div>
                            <div className={style.summaryRow}>
                                <span>Yetkazib berish:</span>
                                <span className={style.free}>Bepul</span>
                            </div>
                            <hr className={style.divider} />
                            <div className={style.summaryTotal}>
                                <span>Jami summa:</span>
                                <span>{totalPrice.toFixed(2)} $</span>
                            </div>
                            
                            <button className={style.checkoutBtn} onClick={handleGoToCheckout}>
                                Rasmiylashtirishga o'tish
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                ) : (
                    /* BO'SH SAVAT HOLATI */
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} 
                        animate={{ opacity: 1, scale: 1 }} 
                        className={style.basketEmptyState}
                    >
                        <div className={style.emptyIcon}>
                            <ShoppingCart size={120} strokeWidth={1} color="#cbd5e1" />
                        </div>
                        <h2>Savatingiz hozircha bo‘sh</h2>
                        <p>Lekin buni tuzatish oson!</p>
                        <button className={style.goHomeBtn} onClick={() => navigate('/')}>
                            Asosiy sahifaga qaytish
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

export default Basket;