import { useDispatch } from "react-redux";
import { removeItem } from "../redux-RTK/slice";
import { useEffect, useState } from "react";

const CartCard = ({ product, handleCartQuatity }) => {
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(product?.quantity || 1);

  const itemQuantity = (btnFlag) => {
    setQuantity((prev) => {
      if (btnFlag === "AD") return prev + 1;
      if (btnFlag === "RM") return prev > 1 ? prev - 1 : 1;
      return prev;
    });
  };

  useEffect(() => {
    handleCartQuatity(quantity, product?.id);
  }, [quantity, product?.id]);

  const cardStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: "130px",
    borderRadius: "14px",
    padding: "10px",
    gap: "10px",
    backdropFilter: "blur(10px)",
    background: "rgba(255, 255, 255, 0.22)",
    boxShadow: "0 4px 18px rgba(31, 38, 135, 0.15)",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    boxSizing: "border-box",
    overflow: "hidden",
  };

  const imageStyle = {
    flex: "0 0 100px",
    height: "100%",
    borderRadius: "10px",
    backgroundImage: `url(${product.images})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  const contentStyle = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minWidth: 0,
  };

  const titleStyle = {
    fontSize: "0.95rem",
    fontWeight: 700,
    color: "#0f1724",
    margin: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  };

  const priceStyle = {
    color: "#10b981",
    fontWeight: 600,
    fontSize: "0.9rem",
    margin: "4px 0",
  };

  const descStyle = {
    fontSize: "0.75rem",
    color: "#475569",
    margin: 0,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
  };

  const buttonStyle = {
    padding: "6px 10px",
    margin: "10px 0",
    backgroundColor: "#111827",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.8rem",
    fontWeight: 600,
    alignSelf: "flex-start",
    transition: "transform 0.12s ease, background 0.12s ease",
  };

  const handleCardHover = (e, isHover) => {
    e.currentTarget.style.transform = isHover
      ? "translateY(-4px)"
      : "translateY(0)";
    e.currentTarget.style.boxShadow = isHover
      ? "0 10px 26px rgba(31,38,135,0.2)"
      : "0 4px 18px rgba(31,38,135,0.15)";
  };

  const handleButtonHover = (e, isHover) =>
    (e.currentTarget.style.backgroundColor = isHover ? "#374151" : "#111827");

  const handleButtonPress = (e, isDown) =>
    (e.currentTarget.style.transform = isDown ? "scale(0.96)" : "scale(1)");
  console.log(product, "productproductproduct");

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => handleCardHover(e, true)}
      onMouseLeave={(e) => handleCardHover(e, false)}
      className="cart-card"
    >
      <div style={imageStyle} />

      <div style={contentStyle}>
        <div style={{ minWidth: 0 }}>
          <h3 style={titleStyle}>{product.title}</h3>
          <div style={priceStyle}>
            ₹
            {(product?.quantity
              ? product.price * product.quantity
              : product?.price
            ).toFixed(2)}
          </div>
          <p style={descStyle}>{product.description}</p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "5rem",
              justifyContent: "space-between",
            }}
          >
            <button
              style={buttonStyle}
              onMouseEnter={(e) => handleButtonHover(e, true)}
              onMouseLeave={(e) => handleButtonHover(e, false)}
              onMouseDown={(e) => handleButtonPress(e, true)}
              onMouseUp={(e) => handleButtonPress(e, false)}
              onTouchStart={(e) => handleButtonPress(e, true)}
              onTouchEnd={(e) => handleButtonPress(e, false)}
              onClick={() => itemQuantity("RM", product?.id)}
            >
              -
            </button>
            <div style={{ display: "flex", alignItems: "center" }}>
              {product?.quantity ? product?.quantity : 1}
            </div>
            <button
              style={buttonStyle}
              onMouseEnter={(e) => handleButtonHover(e, true)}
              onMouseLeave={(e) => handleButtonHover(e, false)}
              onMouseDown={(e) => handleButtonPress(e, true)}
              onMouseUp={(e) => handleButtonPress(e, false)}
              onTouchStart={(e) => handleButtonPress(e, true)}
              onTouchEnd={(e) => handleButtonPress(e, false)}
              onClick={() => itemQuantity("AD", product?.id)}
            >
              +
            </button>
          </div>
          <button
            style={buttonStyle}
            onMouseEnter={(e) => handleButtonHover(e, true)}
            onMouseLeave={(e) => handleButtonHover(e, false)}
            onMouseDown={(e) => handleButtonPress(e, true)}
            onMouseUp={(e) => handleButtonPress(e, false)}
            onTouchStart={(e) => handleButtonPress(e, true)}
            onTouchEnd={(e) => handleButtonPress(e, false)}
            onClick={() => dispatch(removeItem(product))}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
