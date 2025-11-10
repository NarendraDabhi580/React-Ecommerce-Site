import { useDispatch } from "react-redux";
import { clearCart } from "../redux-RTK/slice";
import { useNavigate } from "react-router-dom";

const CartSummary = ({ products }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  console.log(currentPath, "currentPath");

  const totalItems = products?.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );
  const totalPrice = products
    ?.reduce(
      (sum, item) =>
        sum + (item?.quantity ? item.price * item?.quantity : item?.price || 0),
      0
    )
    .toFixed(2);

  const summaryStyle = {
    position: "fixed",
    bottom: "20px",
    left: "20px",
    right: "20px",
    transform: "none",
    width: "calc(100% - 121px)",
    height: "64px",
    zIndex: 10,
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(5px) saturate(170%)",
    WebkitBackdropFilter: "blur(5px) saturate(170%)",
    borderRadius: "16px",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 40px",
  };

  const textGroupStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    color: "#111827",
  };

  const totalText = {
    fontSize: "1rem",
    fontWeight: "600",
  };

  const priceText = {
    fontSize: "1.1rem",
    fontWeight: "700",
    color: "#10b981",
  };

  const buttonStyle = {
    padding: "10px 22px",
    backgroundColor: "#111827",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "600",
    transition: "all 0.2s ease",
  };

  const handleHover = (e, isHover) => {
    e.currentTarget.style.backgroundColor = isHover ? "#374151" : "#111827";
    e.currentTarget.style.transform = isHover ? "scale(1.05)" : "scale(1)";
  };

  const handlePlaceOrder = (totalPrice) => {
    if (totalPrice > 0) {
      alert(`Order placed! Total amount: ₹${totalPrice}`);
      dispatch(clearCart());
      navigate("/");
      return;
    }
    alert("Your cart is empty!");
    navigate("/");
  };

  return (
    <div style={summaryStyle}>
      <div style={textGroupStyle}>
        <span style={totalText}>Total Items: {totalItems}</span>
        <span style={priceText}>Total Price: ₹{totalPrice}</span>
      </div>

      {currentPath !== "/cart" ? (
        <button
          style={buttonStyle}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
          onClick={() => navigate("/cart")}
        >
          Proceed To Checkout
        </button>
      ) : (
        <button
          style={buttonStyle}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
          onClick={() => handlePlaceOrder(totalPrice)}
        >
          Place Order
        </button>
      )}
    </div>
  );
};

export default CartSummary;
