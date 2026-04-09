import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShoppingBag, Users, Layers, DollarSign, TrendingUp, Clock } from 'lucide-react';
import style from './Dashboard.module.scss';

const Dashboard = () => {
  const [data, setData] = useState({ products: [], users: [], revenue: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [p, u] = await Promise.all([
          axios.get('https://fakestoreapi.com/products'),
          axios.get('https://fakestoreapi.com/users')
        ]);
        const total = p.data.reduce((acc, curr) => acc + curr.price, 0);
        setData({ products: p.data, users: u.data, revenue: Math.floor(total) });
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  const stats = [
    { title: "Jami Sotuv", value: `$${data.revenue}`, icon: <DollarSign />, trend: "+12%", color: "gradient-blue" },
    { title: "Faol Mijozlar", value: data.users.length, icon: <Users />, trend: "+5%", color: "gradient-green" },
    { title: "Mahsulotlar", value: data.products.length, icon: <ShoppingBag />, trend: "Stabil", color: "gradient-orange" },
    { title: "Buyurtmalar", value: "154", icon: <TrendingUp />, trend: "+18%", color: "gradient-purple" },
  ];

  return (
    <div className={style.dashboard}>
      <header className={style.header}>
        <div>
          <h1>Xush kelibsiz, Admin!</h1>
          <p>Bugungi do'kon ko'rsatkichlari bilan tanishing.</p>
        </div>
        <div className={style.dateBox}>
          <Clock size={16} /> {new Date().toLocaleDateString()}
        </div>
      </header>

      <div className={style.statsGrid}>
        {stats.map((item, i) => (
          <div key={i} className={`${style.statCard} ${style[item.color]}`}>
            <div className={style.cardContent}>
              <div className={style.textSide}>
                <span>{item.title}</span>
                <h3>{item.value}</h3>
                <small>{item.trend} o'sish</small>
              </div>
              <div className={style.iconSide}>{item.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={style.bottomSection}>
        <div className={style.recentOrders}>
          <div className={style.sectionHeader}>
            <h2>Oxirgi mahsulotlar</h2>
            <button>Hammasini ko'rish</button>
          </div>
          <table className={style.customTable}>
            <thead>
              <tr>
                <th>Mahsulot</th>
                <th>Kategoriya</th>
                <th>Narx</th>
              </tr>
            </thead>
            <tbody>
              {data.products.slice(0, 5).map(p => (
                <tr key={p.id}>
                  <td className={style.productCell}>
                    <img src={p.image} alt="" />
                    <span>{p.title.substring(0, 20)}...</span>
                  </td>
                  <td><span className={style.badge}>{p.category}</span></td>
                  <td><strong>${p.price}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;