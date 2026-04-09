import React from 'react';
import MainSwiper from '../../../components/Swiper/Swiper';
import Category from '../../../components/Categoriy/Category';
import Products from '../../../components/Product/Product';

const ClientProduct = () => {
  return (
    <>
      <MainSwiper /> 
      <Category />
      <Products />
    </>
  );
};

export default ClientProduct;