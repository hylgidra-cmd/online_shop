import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../../../components/Header/Header';
import Footer from '../../../components/Footer/Footer';

const HomeClient = () => {
  return (
    <div>
      <Header />
      
      <main style={{ minHeight: '60vh' }}>
        {/* Sahifalar (Home, Basket, Favorite) shu yerga yuklanadi */}
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};    

export default HomeClient;