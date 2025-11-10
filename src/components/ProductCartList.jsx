import CartCard from "./CartCard";

const ProductCartList = ({ products,handleCartQuatity }) => {
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
    margin: "50px auto",
    gap: "18px",
    padding: "10px 20px",
    boxSizing: "border-box",
    justifyContent: "center",
    position: "relative",
    zIndex: 1,
  };
console.log(products,"productsLIST");


  return (
    <>
      <div style={gridStyle}>
        {products?.map((product, index) => (
          <CartCard key={index} product={product} handleCartQuatity={handleCartQuatity}/>
        ))}
      </div>
    </>
  );
};

export default ProductCartList;
