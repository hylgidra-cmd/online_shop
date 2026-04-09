import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToUser } from '../../store/userSlice/userSlice';
import style from './AuthModel.module.scss';

const AuthModal = ({ isOpen, onClose }) => {
    const [isLoginView, setIsLoginView] = useState(true); // Kirish yoki Regis ko'rinishini almashtirish
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const dispatch = useDispatch();

    if (!isOpen) return null; // Agar modal yopiq bo'lsa hech narsa ko'rsatmaydi

    const handleSubmit = (e) => {
        e.preventDefault();
        if (phone) {
            dispatch(addToUser({ firstName: isLoginView ? "Foydalanuvchi" : name, phone }));
            onClose(); // Kirgandan keyin modalni yopish
        }
    };

    return (
        <div className={style.modalOverlay} onClick={onClose}>
            <div className={style.modalContent} onClick={(e) => e.stopPropagation()}>
                <button className={style.closeBtn} onClick={onClose}>&times;</button>
                
                <h2>{isLoginView ? "Kirish yoki ro'yxatdan o'tish" : "Ro'yxatdan o'tish"}</h2>
                
                <form onSubmit={handleSubmit}>
                    {!isLoginView && (
                        <div className={style.field}>
                            <label>Ismingiz</label>
                            <input 
                                type="text" 
                                placeholder="Ismingizni kiriting" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    )}
                    
                    <div className={style.field}>
                        <label>Telefon raqamingiz</label>
                        <div className={style.phoneInput}>
                            <span>+998</span>
                            <input 
                                type="tel" 
                                placeholder="90 123 45 67" 
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className={style.submitBtn}>
                        {isLoginView ? "Kodni olish" : "SMS kodni olish"}
                    </button>
                </form>

                <div className={style.switchAuth}>
                    <button onClick={() => setIsLoginView(!isLoginView)}>
                        {isLoginView ? "Login orqali kirish" : "Kirishga qaytish"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;