import React from 'react';
import { createBrowserRouter, Navigate } from "react-router-dom";

// Mijoz sahifalari
import HomeClient from '../pages/Client/HomeClient';
import ClientProduct from '../pages/Client/ClientProduct/ClientProduct';
import Basket from '../pages/Client/Basket/Basket';
import Favorite from '../pages/Client/Favorite/Favorite';
import Auth from '../pages/Auth/AuthModal';
import Regis from '../pages/Regis/Regis';
import Orders from '../pages/Client/Orders/Orders';
import Checkout from '../pages/Client/Checkout/Checkout'; // Yangi sahifa

// Komponentlar
import CategoryProduct from '../components/CategoryProduct/CategoryProduct';

// Admin sahifalari
import HomeAdmin from '../pages/Admin/HomeAdmin/HomeAdmin';
import Dashboard from '../pages/Admin/Dashboard/Dashboard';
import AdminProduct from '../pages/Admin/AdminProduct/AdminProduct';
import Category from '../pages/Admin/Category/Category';
import Users from '../pages/Admin/Users/Users';
import Order from '../pages/Admin/Order/Order';
import AddProduct from '../pages/Admin/AdminProduct/AddProduct/AddProduct';

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <HomeClient />, 
    children: [
      {
        index: true,
        element: <ClientProduct />
      },
      {
        path: "category/:id",
        element: <CategoryProduct />
      },
      {
        path: "basket",
        element: <Basket />
      },
      {
        path: "favorite",
        element: <Favorite />
      },
      {
        path: "checkout", // Rasmiylashtirish sahifasi
        element: <Checkout />
      },
      {
        path: "orders",
        element: <Orders />
      },
      {
        path: "auth",
        element: <Auth />
      },
      {
        path: "regis",
        element: <Regis />
      },
      {
        path: "*",
        element: <Navigate to="/" replace />
      }
    ]
  },
  {
    path: "/admin",
    element: <HomeAdmin />,
    children: [
      { index: true,
         element: <Navigate
          to="dashboard" replace />
     },
      { path: "dashboard", 
       element: <Dashboard /> 
      },
      { path: "product", element: <AdminProduct /> },
      { path: "category", element: <Category /> },
      { path: "users", element: <Users /> },
      { path: "order", element: <Order /> },
      { path: "product/add", element: <AddProduct /> },
      { path: "product/add/:id", element: <AddProduct /> }
    ]
  }
]);