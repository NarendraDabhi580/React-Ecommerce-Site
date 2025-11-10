import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../redux-RTK/slice";
import styles from "../styles/styles";
const ProductCard = ({
  product,
  handleCardHover,
  handleButtonHover,
  handleButtonPress,
  animationDelay,
}) => {
  const dispatch = useDispatch();
  const cartSelector = useSelector((state) => state?.cart.items);

  const cardImageStyle = {
    ...styles.productImage,
    backgroundImage: `url(${product.images})`,
  };

  const animatedCardStyle = {
    ...styles.productCard,
    animationDelay: `${animationDelay}s`,
  };

  return (
    <div
      style={animatedCardStyle}
      className="product-card-animation responsive-product-card"
      onMouseEnter={(e) => handleCardHover(e, true)}
      onMouseLeave={(e) => handleCardHover(e, false)}
    >
      <div style={cardImageStyle}></div>

      <h2 style={styles.productTitle}>{product.title}</h2>
      <p style={styles.productPrice}>{"₹ " + product.price}</p>
      <p style={{ fontSize: "0.8rem", color: "#6b7280", marginBottom: "15px" }}>
        {product.description}
      </p>
      <div style={{ display: "flex", alignContent: "center", gap: "10px" }}>
        {cartSelector?.find((items) => {
          return items?.id === product?.id;
        }) ? (
          <button
            style={styles.productRemoveButton}
            onMouseEnter={(e) => handleButtonHover(e, true, "R")}
            onMouseLeave={(e) => handleButtonHover(e, false, "R")}
            onMouseDown={(e) => handleButtonPress(e, true)}
            onMouseUp={(e) => handleButtonPress(e, false)}
            onTouchStart={(e) => handleButtonPress(e, true)}
            onTouchEnd={(e) => handleButtonPress(e, false)}
            onClick={() => dispatch(removeItem(product))}
          >
            Remove Product
          </button>
        ) : (
          <button
            style={styles.productButton}
            onMouseEnter={(e) => handleButtonHover(e, true, "A")}
            onMouseLeave={(e) => handleButtonHover(e, false, "A")}
            onMouseDown={(e) => handleButtonPress(e, true)}
            onMouseUp={(e) => handleButtonPress(e, false)}
            onTouchStart={(e) => handleButtonPress(e, true)}
            onTouchEnd={(e) => handleButtonPress(e, false)}
            onClick={() => dispatch(addItem(product))}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};
export default ProductCard;
