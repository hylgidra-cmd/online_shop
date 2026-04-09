import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToUser } from '../../store/userSlice/userSlice';
import style from './Regis.module.scss';

const Regis = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleRegis = (e) => {
        e.preventDefault();
        if (name && phone) {
            dispatch(addToUser({ firstName: name, phone: phone }));
            navigate('/');
        }
    };

    return (
        <div className={style.regisPage}>
            <div className={style.card}>
                <h2>Ro'yxatdan o'tish</h2>
                <form onSubmit={handleRegis}>
                    <div className={style.field}>
                        <label>Ismingiz</label>
                        <input
                            type="text"
                            placeholder="Ismingizni kiriting"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className={style.field}>
                        <label>Telefon raqamingiz</label>
                        <input
                            type="tel"
                            placeholder="+998 90 123 45 67"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>
                    <button type="submit" className={style.regisBtn}>SMS kodni olish</button>
                </form>
                <button onClick={() => navigate('/auth')} className={style.backBtn}>
                    Kirishga qaytish
                </button>
            </div>
        </div>
    );
};

export default Regis;