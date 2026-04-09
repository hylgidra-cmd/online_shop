import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Edit, Trash2, Plus, Eye } from 'lucide-react';
import style from './AdminProduct.module.scss';

const AdminProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Xatolik:", error);
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Haqiqatan ham ushbu mahsulotni o'chirmoqchimisiz?")) {
      try {
        await axios.delete(`https://fakestoreapi.com/products/${id}`);
        setProducts(products.filter(p => p.id !== id));
      } catch (error) {
        console.error("O'chirishda xatolik:", error);
      }
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) return <div className={style.loader}>Yuklanmoqda...</div>;

  return (
    <div className={style.productPage}>
      <div className={style.pageHeader}>
        <h2>Mahsulotlar boshqaruvi</h2>
        <Link to="/admin/product/add" className={style.addBtn}>
          <Plus size={18} /> Yangi qo'shish
        </Link>
      </div>

      <div className={style.tableContainer}>
        <table>
          <thead>
            <tr>
              <th>Rasm</th>
              <th>Nomi</th>
              <th>Kategoriya</th>
              <th>Narxi</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  <div className={style.imgBox}>
                    <img src={p.image} alt={p.title} />
                  </div>
                </td>
                <td className={style.titleCell}>{p.title}</td>
                <td><span className={style.categoryTag}>{p.category}</span></td>
                <td className={style.priceCell}>${p.price}</td>
                <td>
                  <div className={style.actions}>
                    <button 
                      className={style.editBtn} 
                      onClick={() => navigate(`/admin/product/add/${p.id}`)}
                      title="Tahrirlash"
                    >
                      <Edit size={16} />
                    </button>
                    <button 
                      className={style.deleteBtn} 
                      onClick={() => deleteProduct(p.id)}
                      title="O'chirish"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProduct;