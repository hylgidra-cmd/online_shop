import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Save, ArrowLeft, Image as ImageIcon, LayoutList, DollarSign } from "lucide-react";
import style from "./AddProduct.module.scss";

const AddProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: ""
    });

    // Tahrirlash rejimida bo'lsa, ma'lumotni yuklash
    useEffect(() => {
        if (id) {
            axios.get(`https://fakestoreapi.com/products/${id}`)
                .then(res => {
                    setFormData({
                        title: res.data.title,
                        price: res.data.price,
                        description: res.data.description,
                        category: res.data.category,
                        image: res.data.image
                    });
                })
                .catch(err => console.error("Yuklashda xato:", err));
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // To'g'ri yozilishi
        try {
            const productData = { ...formData, price: Number(formData.price) };
            
            if (id) {
                await axios.put(`https://fakestoreapi.com/products/${id}`, productData);
                alert("Mahsulot muvaffaqiyatli yangilandi!");
            } else {
                await axios.post("https://fakestoreapi.com/products", productData);
                alert("Yangi mahsulot muvaffaqiyatli qo'shildi!");
            }
            navigate("/admin/product");
        } catch (error) {
            console.error("Saqlashda xatolik:", error);
        }
    };

    return (
        <div className={style.addWrapper}>
            <div className={style.header}>
                <button onClick={() => navigate(-1)} className={style.backBtn}>
                    <ArrowLeft size={18} /> Orqaga
                </button>
                <h1>{id ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"}</h1>
            </div>

            <form onSubmit={handleSubmit} className={style.formCard}>
                <div className={style.inputGroup}>
                    <label><LayoutList size={16}/> Mahsulot nomi</label>
                    <input 
                        name="title"
                        type="text" 
                        placeholder="Masalan: Nike Air Max"
                        value={formData.title}
                        onChange={handleChange}
                        required 
                    />
                </div>

                <div className={style.row}>
                    <div className={style.inputGroup}>
                        <label><DollarSign size={16}/> Narxi ($)</label>
                        <input 
                            name="price"
                            type="number" 
                            placeholder="0.00"
                            value={formData.price}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className={style.inputGroup}>
                        <label>Kategoriya</label>
                        <select name="category" value={formData.category} onChange={handleChange} required>
                            <option value="">Tanlang</option>
                            <option value="electronics">Elektronika</option>
                            <option value="jewelery">Taqinchoqlar</option>
                            <option value="men's clothing">Erkaklar kiyimi</option>
                            <option value="women's clothing">Ayollar kiyimi</option>
                        </select>
                    </div>
                </div>

                <div className={style.inputGroup}>
                    <label><ImageIcon size={16}/> Rasm URL manzili</label>
                    <input 
                        name="image"
                        type="text" 
                        placeholder="https://example.com/image.jpg"
                        value={formData.image}
                        onChange={handleChange}
                    />
                </div>

                <div className={style.inputGroup}>
                    <label>Tavsif (Description)</label>
                    <textarea 
                        name="description"
                        rows="4"
                        placeholder="Mahsulot haqida batafsil ma'lumot..."
                        value={formData.description}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <button type="submit" className={style.submitBtn}>
                    <Save size={18} /> {id ? "Yangilashni saqlash" : "Mahsulotni qo'shish"}
                </button>
            </form>
        </div>
    );
};

export default AddProduct;