import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CartPage() {
  const location = useLocation();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const stateCart = location.state?.cartItems;


    if (stateCart && stateCart.length > 0) {
      localStorage.setItem("cart_guest", JSON.stringify(stateCart));
      setCartItems(stateCart);
    } else {
      const savedCart = localStorage.getItem("cart_guest");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    }
  }, [location.state]);

  return (
    <div className="container py-4">
      <h2>🛒 Ваша корзина</h2>
      {cartItems.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <div className="row">
          {cartItems.map((item) => (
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
