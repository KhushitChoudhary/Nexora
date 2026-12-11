import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct, addProduct, updateProduct } from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        price: "",
        rating: "",
        image: "",
        description: "",
        stock: ""
    });

    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data.products);
            
        } catch (error) {
            console.log("Error fetching products:", error);
            
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);


    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if(!confirmDelete) return;

        try {
            await deleteProduct(id);
            setProducts(prev => 
                prev.filter(product => product._id !== id)
            );
            alert("Product deleted successfully!");
            
        } catch (error) {
            alert("Unable to delete product!");
        }
    };

    if(loading) return <h2>Loading products...</h2>


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };



const handleAddProduct = async (e) => {
    e.preventDefault();

    const productData = {
        ...formData,
        price: Number(formData.price),
        rating: Number(formData.rating),
        stock: Number(formData.stock)
    };

    try {
        if (editingId) {
            const data = await updateProduct(editingId, productData);

            setProducts(prev =>
                prev.map(product =>
                    product._id === editingId
                        ? data.product
                        : product
                )
            );

            alert("Product updated successfully!");
            setEditingId(null);

        } else {
            const data = await addProduct(productData);

            setProducts(prev => [...prev, data.product]);

            alert("Product added successfully!");
        }

        setFormData({
            name: "",
            category: "",
            price: "",
            rating: "",
            image: "",
            description: "",
            stock: ""
        });

    } catch (error) {
        console.log(error);
        alert("Unable to save product!");
    }
};



const handleEdit = (product) => {
    setEditingId(product._id);

    setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        rating: product.rating,
        image: product.image,
        description: product.description,
        stock: product.stock
    });
};

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <h3>Total Products: {products.length}</h3>

            <Link to="/admin/orders">Manage Orders</Link>


<form className="admin-form" onSubmit={handleAddProduct}>
    <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

    <input name="name" placeholder="Product Name"
        value={formData.name} onChange={handleChange} required />

    <input name="category" placeholder="Category"
        value={formData.category} onChange={handleChange} required />

    <input name="price" type="number" placeholder="Price"
        value={formData.price} onChange={handleChange} required />

    <input name="rating" type="number" step="0.1" placeholder="Rating"
        value={formData.rating} onChange={handleChange} />

    <input name="image" placeholder="Image URL"
        value={formData.image} onChange={handleChange} required />

    <textarea name="description" placeholder="Description"
        value={formData.description} onChange={handleChange} required />

    <input name="stock" type="number" placeholder="Stock"
        value={formData.stock} onChange={handleChange} required />

    <button type="submit">
        {editingId ? "Update Product" : "Add Product"}
    </button>
</form>


            <div className="admin-products">
                {products.map(product => (
                    <div key={product._id} className="admin-product">
                        <img src={product.image} alt={product.name} />

                        <h3>{product.name}</h3>
                        <p>₹{product.price}</p>
                        <p>Stock: {product.stock}</p>


                        <button className="edit-btn" onClick={() => handleEdit(product)}>
                            Edit
                        </button>

                        <button
                             onClick={() => handleDelete(product._id)} 
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
} 

export default AdminDashboard;