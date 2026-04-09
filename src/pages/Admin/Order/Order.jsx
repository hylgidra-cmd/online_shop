import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShoppingCart, Calendar, CreditCard } from 'lucide-react';
import style from './Order.module.scss';

const Order = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/carts')
      .then(res => setOrders(res.data));
  }, []);

  return (
    <div className={style.container}>
      <h1>Buyurtmalar boshqaruvi</h1>
      <div className={style.orderTable}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Sana</th>
              <th>Mijoz ID</th>
              <th>Status</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>#ORD-{o.id}</td>
                <td><Calendar size={14}/> {o.date.split('T')[0]}</td>
                <td>ID: {o.userId}</td>
                <td><span className={style.statusBadge}>Bajarildi</span></td>
                <td><button className={style.viewBtn}>Batafsil</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Order;