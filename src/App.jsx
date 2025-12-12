import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { Routes, Route, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductList from "./productlist.jsx";
import ShoppingCart from "./cart.jsx";
import Home from "./Home.jsx";
import NotFound from "./components/notfound.jsx";
import "./App.css";

function App() {
  const cartCount = useSelector((state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0)
);


  return (
    <>
      <header>
        <img src="/greenhouselogotext.png" alt="greenhouse logo" />
        <h1>GreenHouse Co.</h1>
        <nav>
          <Link to="/">
            <h3>Home</h3>
          </Link>

          <Link to="/products">
            <h3>Products</h3>
          </Link>

          <Link to="/cart" className="cart-link">
            <div className="cart-icon-container">
              <FontAwesomeIcon 
                icon={faCartShopping}
                style={{ color: "#36582d", fontSize: "28px" }}
              />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </div>
          </Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<ShoppingCart />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
