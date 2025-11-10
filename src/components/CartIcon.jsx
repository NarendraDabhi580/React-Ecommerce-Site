// components/CartIcon.jsx
const CartIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 12.8a2 2 0 0 0 2 1.2h9.42a2 2 0 0 0 2-1.2L23 6H6"></path>
  </svg>
);
export default CartIcon;
