import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useEffect, useState } from "react";
import "./ProductDetails.css";

function ProductDetails({ onAddToCart }){
    const {id} = useParams();


    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data.product);
                
            } catch (error) {
                setError("Unable to load product!");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

        
        const [quantity, setQuantity] = useState(1);

        if (loading) return <h2>Loading product...</h2>;

        if (error) return <h2>{error}</h2>;

        if (!product) return <h2>Product not found</h2>;

        return(
            <section className="product-details">

                <div className="details-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="details-info">

                    <p>{product.category}</p>
                    <h1>{product.name}</h1>
                    <h3>⭐ {product.rating} /5</h3>
                    <h2>₹{product.price}</h2>
                    <p>{product.description}</p>

                    <div className="quality-control">

                        <button
                        onClick={() => 
                            setQuantity((prev) => 
                                Math.max(1, prev - 1)
                            )
                        }
                    >
                            -
                        </button>

                        <span>{quantity}</span>

                        <button
                            onClick={() =>
                                setQuantity((prev) => prev+1)
                            }
                        >
                            +
                        </button>
                    </div>

                    <h3>Total: ₹{product.price * quantity}</h3>

                    <button
                        onClick={() => onAddToCart(product, quantity)}
                    >
                        Add to Cart
                    </button>
                </div>
            </section>
        );
}

export default ProductDetails;