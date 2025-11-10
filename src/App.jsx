import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import styles from "./styles/styles";
import globalStyles from "./styles/globalStyles";
import AppBar from "./components/AppBar";
import ProductCard from "./components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./redux-RTK/productSlice";
import { useEffect, useState } from "react";
import ProductCartList from "./components/ProductCartList";
import CartSummary from "./components/CartSummary";

const HomePage = ({
  selector,
  handleCardHover,
  handleButtonHover,
  handleButtonPress,
}) => (
  <div style={styles.mainContent} className="responsive-main-content">
    {selector.map((product, index) => (
      <ProductCard
        key={product.id}
        product={product}
        handleCardHover={handleCardHover}
        handleButtonHover={handleButtonHover}
        handleButtonPress={handleButtonPress}
        animationDelay={index * 0.1}
      />
    ))}
  </div>
);

const App = () => {
  const cartSelector = useSelector((state) => state?.cart?.items);
  const selector = useSelector((state) => state?.products?.items);
  const dispatch = useDispatch();
  const [actualCart, setActualCart] = useState(
    localStorage?.getItem("cartData")
      ? JSON.parse(localStorage?.getItem("cartData"))
      : cartSelector
  );

  useEffect(() => {
    setActualCart(cartSelector);
  }, [cartSelector]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleButtonPress = (e, isDown) => {
    e.currentTarget.style.transform = isDown ? "scale(0.95)" : "scale(1)";
  };

  const handleButtonHover = (e, isHovering, btnId) => {
    e.currentTarget.style.backgroundColor = isHovering
      ? "#374151"
      : btnId === "A"
      ? "#058928ff"
      : "#af0312ff";
  };

  const handleCardHover = (e, isHovering) => {
    e.currentTarget.style.boxShadow = isHovering
      ? "0 12px 30px rgba(0, 0, 0, 0.15)"
      : "0 8px 25px rgba(0, 0, 0, 0.1)";
    e.currentTarget.style.transform = isHovering
      ? "translateY(-5px) scale(1.02)"
      : "translateY(0) scale(1)";
  };

  const handleAppBarHover = (e, isHovering, type) => {
    e.currentTarget.style.transform = isHovering ? "scale(1.05)" : "scale(1)";
    if (type === "cart") {
      e.currentTarget.style.transform = isHovering ? "scale(1.1)" : "scale(1)";
    }
  };

  const handleCartQuatity = (quantity, id) => {
    setActualCart((prevCart) => {
      const parsedQua = parseInt(quantity);

      const cartItems = prevCart?.map((item) => {
        return item?.id === id ? { ...item, quantity } : item;
      });

      localStorage.setItem("cartData", JSON.stringify(cartItems));
      return cartItems;
    });
  };

  useEffect(() => {
    console.log(actualCart, "actualCart", cartSelector);
  }, [actualCart]);

  return (
    <Router>
      <div style={styles.appBackground}>
        <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
        <div style={styles.shape1} className="shape1"></div>
        <div style={styles.shape2} className="shape2"></div>

        <AppBar handleAppBarHover={handleAppBarHover} />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                selector={selector}
                handleCardHover={handleCardHover}
                handleButtonHover={handleButtonHover}
                handleButtonPress={handleButtonPress}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <ProductCartList
                products={actualCart}
                handleCartQuatity={handleCartQuatity}
              />
            }
          />
        </Routes>
        <CartSummary products={actualCart} />
      </div>
    </Router>
  );
};

export default App;
