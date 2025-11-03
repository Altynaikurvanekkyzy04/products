import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Favorites() {
  const location = useLocation();
  const [favoriteItems, setFavoriteItems] = useState([]);

  useEffect(() => {
    const stateFavorites = location.state?.favoriteItems;

    if (stateFavorites && stateFavorites.length > 0) {
      localStorage.setItem("favorites_guest", JSON.stringify(stateFavorites));
      setFavoriteItems(stateFavorites);
    } else {
      const savedFavorites = localStorage.getItem("favorites_guest");
      if (savedFavorites) {
        setFavoriteItems(JSON.parse(savedFavorites));
      }
    }
  }, [location.state]);

  return (
    <div className="container py-4">
      <h2>❤️ Избранное</h2>
      {favoriteItems.length === 0 ? (
        <p>Нет избранных товаров</p>
      ) : (
        <div className="row">
          {favoriteItems.map((item) => (
            <div key={item.id} className="col-md-4 mb-3">
              <div className="card p-3 h-100">
                <img
                  src={item.image || "https://via.placeholder.com/150"}
                  className="card-img-top"
                  alt={item.title || "Product"}
                />
                <h5>{item.title || "Без названия"}</h5>
                <p>Цена: {(item.price ?? 0).toLocaleString("ru-RU")} сом</p>
              </div>
            </div>
          ))}
        </div>
      )}
      <Link to="/" className="btn btn-primary mt-3">
        ⬅ Назад в магазин
      </Link>
    </div>
  );
}
