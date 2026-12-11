import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { Search } from "lucide-react";
import { getProducts } from "../services/api";
import "./Products.css";

function Products({
    onAddToCart,
    onToggleWishlist,
    wishlist = []
}) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [searchParams] = useSearchParams();

    const [category, setCategory] = useState(searchParams.get("category") || "All");

    const [sort, setSort] = useState("default");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data.products);
            } catch (error) {
                setError("Unable to load products!");
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return <h2>Loading products...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    const filteredProducts = products.filter((product) => {
        const matchSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            category === "All" || product.category === category;

        return matchSearch && matchCategory;
    });

    if (sort === "lowToHigh") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === "highToLow") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <section className="products-section">

            <div className="products-heading">
                <div>
                    <p>OUR COLLECTION</p>
                    <h2>Explore Products</h2>
                </div>

                <span>{filteredProducts.length} Products Found</span>
            </div>

            <div className="product-controls">
                <div className="search-box">
                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Accessories">Accessories</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="default">Sort By</option>
                    <option value="lowToHigh">Price: Low to High</option>
                    <option value="highToLow">Price: High to Low</option>
                </select>
            </div>

            <div className="products-grid">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                            onAddToCart={onAddToCart}
                            onToggleWishlist={onToggleWishlist}
                            isWishlisted={wishlist.some(
                                (item) => item._id === product._id
                            )}
                        />
                    ))
                ) : (
                    <p className="no-products">No products found!</p>
                )}
            </div>

        </section>
    );
}

export default Products;