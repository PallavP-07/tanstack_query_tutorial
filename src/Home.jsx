import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  const [carted, setCarted] = useState(false);
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/product-detail/${product.id}`);
  };

  return (
    <div style={styles.card} className="product-card">
      <div style={styles.imageWrap} className="product-image-wrap">
        <img
          src={product.image}
          alt={product.title}
          style={styles.image}
        />
      </div>
      <div style={styles.info}>
        <h3 style={styles.title}>{product.title.length > 38 ? product.title.slice(0, 35) + '...' : product.title}</h3>
        <span style={styles.category}>{product.category}</span>
        <div style={styles.row}>
          <span style={styles.price}>${product.price}</span>
          <span style={styles.rating}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 20 20"
              fill="#fbbf24"
              style={{ verticalAlign: "middle", marginRight: 2 }}
            >
              <path d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
            </svg>
            {product.rating.rate}
          </span>
        </div>
        <div style={styles.actionsRow}>
          <button
            style={{
              ...styles.button,
              background:
                liked === true
                  ? "linear-gradient(90deg,#ff5858,#f09819)"
                  : "#f3f4f6",
              color: liked ? "#fff" : "#e74c3c",
              border: liked ? "none" : "1.2px solid #e74c3c",
            }}
            onClick={() => setLiked((v) => !v)}
          >
            {liked ? "♥" : "♡"}
          </button>
          <button
            style={{
              ...styles.button,
              background:
                carted === true
                  ? "linear-gradient(90deg,#43cea2,#185a9d)"
                  : "#f3f4f6",
              color: carted ? "#fff" : "#185a9d",
              border: carted ? "none" : "1.2px solid #185a9d",
            }}
            onClick={() => setCarted((v) => !v)}
          >
            {carted ? "✔" : "+"}
          </button>
          <button
            style={{
              ...styles.button,
              background: '#6366f1',
              color: '#fff',
              border: 'none',
              marginLeft: 4,
            }}
            onClick={handleViewDetails}
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}

function Home({ productData }) {
  // fallback for demo if no prop is passed
  const demoProducts = [
    {
      id: 1,
      title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      price: 109.95,
      description:
        "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
      category: "men's clothing",
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
      rating: {
        rate: 3.9,
        count: 120,
      },
    },
    {
      id: 2,
      title: "Mens Casual Premium Slim Fit T-Shirts ",
      price: 22.3,
      description:
        "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing.",
      category: "men's clothing",
      image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879_.jpg",
      rating: {
        rate: 4.1,
        count: 259,
      },
    },
    {
      id: 3,
      title: "White Gold Plated Princess",
      price: 9.99,
      description:
        "Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her. Gifts to spoil your love more for Engagement, Wedding, Anniversary...",
      category: "jewelery",
      image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
      rating: {
        rate: 3.0,
        count: 400,
      },
    },
    {
      id: 4,
      title: "Solid Gold Petite Micropave ",
      price: 168,
      description:
        "Satisfaction Guaranteed. Return or exchange any order within 30 days. Designed and sold by Hafeez Center in the United States.",
      category: "jewelery",
      image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg",
      rating: {
        rate: 4.0,
        count: 200,
      },
    },
    {
      id: 5,
      title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
      price: 695,
      description:
        "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl.",
      category: "jewelery",
      image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
      rating: {
        rate: 4.6,
        count: 400,
      },
    },
  ];
  const products = Array.isArray(productData) && productData.length > 0 ? productData : demoProducts;

  return (
    <div style={styles.container}>
      <div style={styles.grid} className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <style>{`
        .product-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 20px;
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
        }
        .product-card {
          display: flex;
          flex-direction: column;
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 2px 12px rgba(80,80,180,0.10);
          padding: 14px 10px 10px 10px;
          transition: box-shadow 0.18s, transform 0.18s;
          position: relative;
          overflow: hidden;
          z-index: 1;
          margin: 0;
          align-items: center;
          min-width: 0;
        }
        .product-card:hover {
          box-shadow: 0 8px 24px rgba(80,80,180,0.16);
          transform: translateY(-2px) scale(1.03);
        }
        .product-image-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          margin-bottom: 8px;
        }
        .product-image-wrap img {
          width: 80px;
          height: 80px;
          object-fit: contain;
          border-radius: 8px;
          background: #f3f3f3;
          box-shadow: 0 1px 6px rgba(0,0,0,0.04);
        }
        @media (max-width: 1300px) {
          .product-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        @media (max-width: 1000px) {
          .product-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 700px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 500px) {
          .product-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
    background: "linear-gradient(120deg,#f8fafc 60%,#e0e7ff 100%)",
    padding: "24px 0",
  },
  grid: {},
  card: {},
  imageWrap: {},
  image: {},
  info: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  title: {
    fontSize: 14,
    fontWeight: 700,
    margin: "0 0 2px 0",
    color: "#22223b",
    lineHeight: 1.2,
    textAlign: "center",
    minHeight: 32,
    maxHeight: 36,
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  category: {
    fontSize: 10,
    color: "#6c63ff",
    background: "#f3f0ff",
    padding: "1px 7px",
    borderRadius: 7,
    alignSelf: "center",
    fontWeight: 500,
    marginBottom: 2,
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    margin: "4px 0",
    justifyContent: "center",
  },
  actionsRow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    margin: "8px 0 0 0",
    justifyContent: "center",
  },
  price: {
    fontSize: 12,
    fontWeight: 700,
    color: "#222",
    letterSpacing: 0.5,
  },
  rating: {
    fontSize: 11,
    color: "#fbbf24",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
  },
  button: {
    padding: "4px 10px",
    border: "none",
    borderRadius: 7,
    fontSize: 12,
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.18s",
    marginRight: 1,
    boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
    outline: "none",
  },
};

export default Home;
