import { Link } from "react-router-dom";

function Home(){
    return(
        <main>
            <section className="hero">
                <div className="hero-content">
                    <p className="hero-tag">WELCOME TO NEXORA</p>

                    <h1>
                        Discover Your
                        <br />
                        Next Favourite Thing.
                    </h1>

                    <p className="hero-description">
                        Explore premium products, discover new styles
                        and enjoy a smarter shopping experience.
                    </p>

                    <Link to= "/shop" className="shop-btn">
                        Explore Collection
                    </Link>
                </div>
            </section>

            <section className="categories" id="categories">
                <h2>Shop by Category</h2>

                <div className="category-list">

  <Link
    to="/shop?category=Electronics"
    className="category-card"
  >
    🎧
    <p>Electronics</p>
  </Link>

  <Link
    to="/shop?category=Fashion"
    className="category-card"
  >
    👕
    <p>Fashion</p>
  </Link>

  <Link
    to="/shop?category=Accessories"
    className="category-card"
  >
    ⌚
    <p>Accessories</p>
  </Link>

  <Link
    to="/shop"
    className="category-card"
  >
    🛍️
    <p>All Categories</p>
  </Link>

</div>
            </section>
        </main>
    )
}

export default Home;