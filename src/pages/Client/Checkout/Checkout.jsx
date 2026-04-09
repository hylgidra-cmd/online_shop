import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addOrder } from '../../../store/orderSlice/orderSlice';
import { deleteAll } from '../../../store/basketSlice/basketSlice';
import style from './Checkout.module.scss';

const Checkout = () => {
    const { basket } = useSelector((state) => state.basket);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        firstName: '',
        phone: '+998',
        region: '',
        paymentMethod: 'card'
    });

    const totalSum = basket.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);

    const handleSubmit = (e) => {
        // 1. Sahifa yangilanib ketishini to'xtatamiz
        e.preventDefault();

        // 2. Savat bo'sh bo'lsa, xaridni to'xtatamiz
        if (basket.length === 0) {
            alert("Savatingiz bo'sh! Buyurtma berish uchun mahsulot qo'shing.");
            return;
        }

        // 3. Telefon raqami uzunligini qo'lda ham tekshiramiz (+998 va 9 ta raqam)
        if (formData.phone.length < 13) {
            alert("Iltimos, telefon raqamingizni to'liq kiriting!");
            return;
        }

        const newOrder = {
            id: Math.floor(Math.random() * 1000000).toString(),
            status: "Yig'ilyapti",
            createdAt: new Date().toLocaleString(),
            totalPrice: totalSum.toFixed(2),
            items: [...basket],
            customer: formData
        };

        dispatch(addOrder(newOrder)); // Buyurtmani Redux-ga saqlash
        dispatch(deleteAll());        // Savatni tozalash
        navigate('/user/orders');     // Orders sahifasiga o'tish
    };

    return (
        <div className={style.checkoutPage}>
            <div className={style.container}>
                {/* DIQQAT: Formaga "orderForm" ID-sini berdik va 
                    onSubmit hodisasini aynan shu yerga bog'ladik.
                */}
                <form id="orderForm" className={style.mainForm} onSubmit={handleSubmit}>
                    <h2>Buyurtmani rasmiylashtirish</h2>
                    
                    <section className={style.section}>
                        <h3>1. Qabul qiluvchi ma'lumotlari</h3>
                        <div className={style.inputGroup}>
                            <input 
                                type="text" 
                                placeholder="Ismingiz" 
                                value={formData.firstName}
                                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                                required // To'ldirilmasa, brauzer o'tkazmaydi
                            />
                            <input 
                                type="tel" 
                                placeholder="+998901234567"
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                required // To'ldirilmasa, brauzer o'tkazmaydi
                            />
                        </div>
                    </section>

                    <section className={style.section}>
                        <h3>2. Yetkazib berish manzili</h3>
                        <select 
                            value={formData.region} 
                            onChange={(e) => setFormData({...formData, region: e.target.value})}
                            required // Tanlanmasa, brauzer o'tkazmaydi
                        >
                            <option value="">Tumanni tanlang</option>
                            <option value="Chilonzor">Chilonzor</option>
                            <option value="Yunusobod">Yunusobod</option>
                            <option value="Mirzo Ulugbek">Mirzo Ulug'bek</option>
                        </select>
                    </section>

                    <section className={style.section}>
                        <h3>3. To'lov turi</h3>
                        <div className={style.paymentMethods}>
                            <label className={formData.paymentMethod === 'card' ? style.active : ''}>
                                <input 
                                    type="radio" 
                                    name="payment"
                                    checked={formData.paymentMethod === 'card'} 
                                    onChange={() => setFormData({...formData, paymentMethod: 'card'})} 
                                />
                                Plastik karta
                            </label>
                            <label className={formData.paymentMethod === 'cash' ? style.active : ''}>
                                <input 
                                    type="radio" 
                                    name="payment"
                                    checked={formData.paymentMethod === 'cash'} 
                                    onChange={() => setFormData({...formData, paymentMethod: 'cash'})} 
                                />
                                Naqd pul
                            </label>
                        </div>
                    </section>
                </form>

                <aside className={style.summaryCard}>
                    <h3 className={style.summaryTitle}>Buyurtmangiz</h3>
                    <div className={style.totalInfo}>
                        <div className={style.row}>
                            <span>Mahsulotlar ({basket.length}):</span>
                            <span>{totalSum.toFixed(2)} $</span>
                        </div>
                        <div className={style.row}>
                            <span>Yetkazib berish:</span>
                            <span className={style.free}>Bepul</span>
                        </div>
                        <hr />
                        <div className={`${style.row} ${style.final}`}>
                            <span>Jami:</span>
                            <span>{totalSum.toFixed(2)} $</span>
                        </div>
                    </div>
                    
                    {/* TUGMA FORMADAN TASHQARIDA:
                        type="submit" — bu tugma nimanidir yuborishini bildiradi.
                        form="orderForm" — bu tepadagi <form id="orderForm"> ga ulanadi.
                        onClick={handleSubmit} KERAK EMAS, o'rniga "form" ishlaydi.
                    */}
                    <button 
                        type="submit" 
                        form="orderForm" 
                        className={style.orderBtn}
                    >
                        Buyurtma berish
                    </button>
                </aside>
            </div>
        </div>
    );
};

export default Checkout;