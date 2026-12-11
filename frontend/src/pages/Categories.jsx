
import { Link } from "react-router-dom";
import "./Categories.css";

function Categories() {
  const categories = [
    { name: "Electronics", icon: "🎧" },
    { name: "Fashion", icon: "👕" },
    { name: "Accessories", icon: "⌚" },
  ];

  return (
    <section className="categories-page">
      <h1>Shop by Category</h1>
      <p>Explore our collections</p>

      <div className="categories-page-grid">
        {categories.map((category) => (
          <Link
            to={`/shop?category=${encodeURIComponent(category.name)}`}
            className="categories-page-card"
            key={category.name}
          >
            <span>{category.icon}</span>
            <h3>{category.name}</h3>
            <p>Explore Collection →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;
