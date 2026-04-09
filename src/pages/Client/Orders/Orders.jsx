import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingBag, PackageCheck, User, Phone, MapPin } from 'lucide-react';
import style from './Orders.module.scss';

const Orders = () => {
    const navigate = useNavigate();
    const orders = useSelector((state) => state.orders.orders || []);
    
    // 1. Qaysi tab faolligini saqlash uchun state
    const [activeTab, setActiveTab] = useState('orders'); // 'orders' yoki 'profile'

    return (
        <div className={style.ordersPage}>
            <div className={style.container}>
                <h1 className={style.title}>Madiyar Doshmanov</h1>

                <div className={style.wrapper}>
                    {/* SIDEBAR */}
                    <aside className={style.sidebar}>
                        <div 
                            className={`${style.sideItem} ${activeTab === 'orders' ? style.active : ''}`}
                            onClick={() => setActiveTab('orders')}
                        >
                            Buyurtmalarim
                        </div>
                        <div 
                            className={`${style.sideItem} ${activeTab === 'profile' ? style.active : ''}`}
                            onClick={() => setActiveTab('profile')}
                        >
                            Maʼlumotlarim
                        </div>
                    </aside>

                    {/* MAIN CONTENT */}
                    <main className={style.mainContent}>
                        {activeTab === 'orders' ? (
                            <>
                                <div className={style.filterTabs}>
                                    <button className={style.tabActive}>
                                        Barcha buyurtmalar ({orders.length})
                                    </button>
                                </div>

                                {orders.length > 0 ? (
                                    <div className={style.ordersList}>
                                        {orders.map((order) => (
                                            <div key={order.id} className={style.orderCard}>
                                                <div className={style.orderHeader}>
                                                    <div className={style.orderId}>
                                                        <PackageCheck size={20} color="#00b159" />
                                                        <span>Buyurtma #{order.id}</span>
                                                    </div>
                                                    <span className={style.statusBadge}>{order.status}</span>
                                                </div>
                                                
                                                <div className={style.orderInfo}>
                                                    <p>Sana: <strong>{order.createdAt}</strong></p>
                                                    <p>Mahsulotlar soni: <strong>{order.items.length} ta</strong></p>
                                                    <p className={style.price}>Jami: <strong>{order.totalPrice} $</strong></p>
                                                </div>

                                                <div className={style.orderItemsImages}>
                                                    {order.items.slice(0, 5).map((item, idx) => (
                                                        <img key={idx} src={item.image} alt={item.title} title={item.title} />
                                                    ))}
                                                    {order.items.length > 5 && <span>+{order.items.length - 5}</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className={style.emptyBox}>
                                        <ShoppingBag size={80} color="#e5e7eb" strokeWidth={1} />
                                        <h2>Hali buyurtma bermagansiz</h2>
                                        <button className={style.btnPrimary} onClick={() => navigate('/')}>
                                            Xaridlarni boshlash
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* MA'LUMOTLARIM QISMI */
                            <div className={style.profileSection}>
                                <h2 className={style.sectionTitle}>Shaxsiy ma'lumotlar</h2>
                                <div className={style.profileCard}>
                                    <div className={style.infoRow}>
                                        <User size={20} />
                                        <div>
                                            <span>Foydalanuvchi:</span>
                                            <p>Madiyar Doshmanov</p>
                                        </div>
                                    </div>
                                    <div className={style.infoRow}>
                                        <Phone size={20} />
                                        <div>
                                            <span>Telefon:</span>
                                            <p>+998 90 123 45 67</p>
                                        </div>
                                    </div>
                                    <div className={style.infoRow}>
                                        <MapPin size={20} />
                                        <div>
                                            <span>Asosiy manzil:</span>
                                            <p>O'zbekiston, Toshkent</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Orders;