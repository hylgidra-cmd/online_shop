import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, ListTree, Users, ClipboardList, LogOut } from 'lucide-react';
import style from './HomeAdmin.module.scss';

const HomeAdmin = () => {
  const menuItems = [
    { path: 'dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: 'product', name: 'Mahsulotlar', icon: <ShoppingBag size={20} /> },
    { path: 'category', name: 'Kategoriyalar', icon: <ListTree size={20} /> },
    { path: 'users', name: 'Foydalanuvchilar', icon: <Users size={20} /> },
    { path: 'order', name: 'Buyurtmalar', icon: <ClipboardList size={20} /> },
  ];

  return (
    <div className={style.adminLayout}>
      <aside className={style.sidebar}>
        <div className={style.logo}>
          <h2>Textomart<span>*</span></h2>
        </div>
        
        <nav className={style.nav}>
          {menuItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => isActive ? `${style.link} ${style.active}` : style.link}
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <button className={style.logout}>
          <LogOut size={20} />
          <span>Chiqish</span>
        </button>
      </aside>

      <main className={style.mainContent}>
        <header className={style.topBar}>
          <h3>Admin Panel boshqaruvi</h3>
          <div className={style.userProfile}>
            <span>Admin</span>
            <div className={style.avatar}>A</div>
          </div>
        </header>
        
        <section className={style.pageBody}>
          <Outlet /> {/* Sahifalar shu yerda almashadi */}
        </section>
      </main>
    </div>
  );
};

export default HomeAdmin;