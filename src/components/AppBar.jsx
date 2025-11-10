import { clearCart } from "../redux-RTK/slice";
import styles from "../styles/styles";
import CartIcon from "./CartIcon";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const AppBar = ({ handleAppBarHover }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartSelector = useSelector((state) => state?.cart?.items);

  const handleButtonPress = (e, isDown) => {
    e.currentTarget.style.transform = isDown ? "scale(0.95)" : "scale(1)";
  };

  const handleButtonHover = (e, isHovering) => {
    e.currentTarget.style.backgroundColor = isHovering
      ? "#374151"
      : "#0e03afff";
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    navigate("/");
  }

  return (
    <header style={styles.glassAppBar} className="responsive-app-bar">
      {/* LEFT: LOGO */}
      <div
        className="app-bar-left"
        style={{ display: "flex", alignItems: "center" }}
      >
        <span
          style={styles.nameText}
          onMouseEnter={(e) => handleAppBarHover(e, true, "logo")}
          onMouseLeave={(e) => handleAppBarHover(e, false, "logo")}
          onClick={() => navigate("/")}
        >
          Narendra Dabhi
        </span>
      </div>

      {/* RIGHT: BUTTONS + CART */}
      <div
        className="app-bar-right"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "20px",
          flexWrap: "nowrap",
        }}
      >
        <button
          style={styles.productClearButton}
          onMouseEnter={(e) => handleButtonHover(e, true)}
          onMouseLeave={(e) => handleButtonHover(e, false)}
          onMouseDown={(e) => handleButtonPress(e, true)}
          onMouseUp={(e) => handleButtonPress(e, false)}
          onTouchStart={(e) => handleButtonPress(e, true)}
          onTouchEnd={(e) => handleButtonPress(e, false)}
          onClick={() => navigate("/")}
        >
          Home
        </button>

        <button
          style={styles.productClearButton}
          onMouseEnter={(e) => handleButtonHover(e, true)}
          onMouseLeave={(e) => handleButtonHover(e, false)}
          onMouseDown={(e) => handleButtonPress(e, true)}
          onMouseUp={(e) => handleButtonPress(e, false)}
          onTouchStart={(e) => handleButtonPress(e, true)}
          onTouchEnd={(e) => handleButtonPress(e, false)}
          onClick={() => handleClearCart()}
        >
          Clear Cart
        </button>

        <div
          style={styles.cartButtonContainer}
          onMouseEnter={(e) => handleAppBarHover(e, true, "cart")}
          onMouseLeave={(e) => handleAppBarHover(e, false, "cart")}
        >
          <span style={styles.cartIconWrapper}>
            <CartIcon onClick={() => navigate("/cart")} />
          </span>
          <div style={styles.cartBadge}>{cartSelector?.length ?? 0}</div>
        </div>
      </div>
    </header>
  );
};

export default AppBar;
