// styles/globalStyles.js
const globalStyles = `
  @keyframes fadeInSlideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .product-card-animation {
    animation: fadeInSlideUp 0.8s ease-out forwards;
    animation-fill-mode: both; 
  }

  @media (max-width: 640px) {
    .responsive-app-bar {
      width: calc(100% - 53px) !important; 
      left: 10px !important;
      right: 10px !important;
      padding: 0 15px !important; 
    }
    .responsive-main-content {
      justify-content: center !important;
      padding: 10px !important;
      flex-direction: column !important;
      gap: 15px !important;
    }
    .responsive-product-card {
      max-width: 90% !important;
      width: 100% !important;
      margin: 0 auto 15px auto !important;
    }
    .shape1 {
      width: 150px !important;
      height: 150px !important;
      filter: blur(50px) !important;
    }
    .shape2 {
      width: 200px !important;
      height: 200px !important;
      filter: blur(60px) !important;
    }
  }
  @media (max-width: 640px) {
  .responsive-app-bar {
    width: calc(100% - 61px) !important;
    left: 20px !important;
    right: 20px !important;
    padding: 0 10px !important;
    height: 7% !important;
    flex-direction: row !important;
    justify-content: space-between !important;
    align-items: center !important;
    gap: 10px !important;
    flex-wrap: nowrap !important; /* prevents wrapping */
  }

  .app-bar-left span {
    font-size: 1rem !important;
  }

  .app-bar-right {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    flex-wrap: nowrap !important;
  }

  .app-bar-right button {
    font-size: 0.8rem !important;
    padding: 6px 10px !important;
  }
}


`;
export default globalStyles;
