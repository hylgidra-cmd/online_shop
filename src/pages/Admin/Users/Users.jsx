import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { User, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import style from './Users.module.scss';

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className={style.container}>
      <div className={style.header}>
        <h1>Tizim foydalanuvchilari</h1>
        <span>Jami: {users.length} nafar</span>
      </div>
      <div className={style.userGrid}>
        {users.map(u => (
          <div key={u.id} className={style.userCard}>
            <div className={style.avatar}>
              {u.name.firstname[0]}{u.name.lastname[0]}
            </div>
            <div className={style.info}>
              <h3>{u.name.firstname} {u.name.lastname} <ShieldCheck size={16} color="#0ea5e9"/></h3>
              <p><Mail size={14}/> {u.email}</p>
              <p><Phone size={14}/> {u.phone}</p>
              <p><MapPin size={14}/> {u.address.city}, {u.address.street}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;