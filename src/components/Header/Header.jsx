import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { User, Heart, ShoppingCart, ChevronDown, LogOut, ShoppingBag, Search } from 'lucide-react';
import { logout } from '../../store/userSlice/userSlice';
import AuthModal from '../../pages/Auth/AuthModal';
import style from './Header.module.scss';

const Header = () => {
    const { user } = useSelector((state) => state.user);
    const { basket } = useSelector((state) => state.basket || { basket: [] });
    
    // 1. Qidiruv so'zi uchun state
    const [searchTerm, setSearchTerm] = useState("");
    
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAuthOpen, setIsAuthOpen] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // 2. Qidiruv funksiyasi
    const handleSearch = (e) => {
        e.preventDefault(); // Sahifa yangilanib ketmasligi uchun
        
        if (searchTerm.trim()) {
            // Asosiy sahifaga qidiruv parametri bilan yuboramiz
            navigate(`/?search=${searchTerm.trim()}`);
        } else {
            // Agar bo'sh bo'lsa, shunchaki asosiy sahifaga qaytaramiz
            navigate('/');
        }
    };

    const handleUserClick = () => {
        if (user) {
            setIsMenuOpen(!isMenuOpen);
        } else {
            setIsAuthOpen(true);
        }
    };

    return (
        <>
            <header className={style.header}>
                <div className={style.mainHeader}>
                    <div className={style.container}>
                        {/* LOGOTIP */}
                        <Link to="/" className={style.logo}>
                            <h1>Textomart<span>*</span></h1>
                        </Link>

                        {/* QIDIRUV FORMALARI */}
                        <form className={style.searchWrapper} onSubmit={handleSearch}>
                            <input 
                                type="text" 
                                placeholder="Mahsulotlar izlash..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button type="submit" className={style.searchBtn}>
                                <Search size={20} color="#fff" />
                            </button>
                        </form>

                        {/* O'NG TOMONDAGI AMALLAR */}
                        <div className={style.actions}>
                            {/* Foydalanuvchi qismi */}
                            <div className={style.actionItem} onClick={handleUserClick}>
                                <div className={style.iconCircle}>
                                    <User size={22} />
                                </div>
                                <div className={style.textInfo}>
                                    <span>{user ? user.firstName : 'Kirish'}</span>
                                    {user && <ChevronDown size={12} className={isMenuOpen ? style.rotate : ''} />}
                                </div>

                                {/* Dropdown Menu */}
                                {user && isMenuOpen && (
                                    <div className={style.dropdown}>
                                        <ul className={style.menuList}>
                                            <li onClick={() => { navigate('/orders'); setIsMenuOpen(false); }}>
                                                <ShoppingBag size={18} /> Buyurtmalar
                                            </li>
                                            <li onClick={() => { navigate('/favorite'); setIsMenuOpen(false); }}>
                                                <Heart size={18} /> Saralangan
                                            </li>
                                            <li onClick={() => { dispatch(logout()); setIsMenuOpen(false); }} className={style.logout}>
                                                <LogOut size={18} /> Chiqish
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </div>

                            {/* Saralanganlar */}
                            <Link to="/favorite" className={style.actionItem}>
                                <div className={style.iconCircle}><Heart size={22} /></div>
                                <div className={style.textInfo}><span>Saralangan</span></div>
                            </Link>

                            {/* Savat */}
                            <Link to="/basket" className={style.actionItem}>
                                <div className={style.iconCircle}>
                                    <ShoppingCart size={22} />
                                    {basket?.length > 0 && <span className={style.badge}>{basket.length}</span>}
                                </div>
                                <div className={style.textInfo}><span>Savat</span></div>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* MODAL OYNASI */}
            <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        </>
    );
};

export default Header;