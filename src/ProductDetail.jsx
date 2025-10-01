import { useParams, useNavigate } from "react-router-dom";

import { useProductByIdQuery } from "../api/react_query";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError, error } = useProductByIdQuery(id);

  if (isLoading) return <div style={styles.center}>Loading...</div>;
  if (isError) return <div style={styles.center}>Error: {error.message}</div>;

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          &larr; Back
        </button>
        <div style={styles.flexWrap}>
          <div style={styles.imgCol}>
            <img src={data.image} alt={data.title} style={styles.image} />
          </div>
          <div style={styles.infoCol}>
            <h2 style={styles.title}>{data.title}</h2>
            <div style={styles.category}>{data.category}</div>
            <div style={styles.price}>${data.price}</div>
            <div style={styles.rating}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="#fbbf24"
                style={{ verticalAlign: "middle", marginRight: 2 }}
              >
                <path d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
              </svg>
              {data.rating.rate}{" "}
              <span style={{ color: "#888", fontSize: 13 }}>
                ({data.rating.count})
              </span>
            </div>
            <p style={styles.desc}>{data.description}</p>
            <div style={styles.actionsRow}>
              <button style={styles.actionBtn}>Add to Cart</button>
              <button style={{ ...styles.actionBtn, background: "#e74c3c" }}>
                ♥ Like
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 800px) {
          .product-detail-flex {
            flex-direction: column !important;
            gap: 24px !important;
          }
          .product-detail-img {
            justify-content: center !important;
            align-items: center !important;
          }
        }
      `}</style>
    </div>
  );
};

const styles = {
  bg: {
    minHeight: "100vh",
    background: "linear-gradient(120deg,#f8fafc 60%,#e0e7ff 100%)",
    padding: "40px 0",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  card: {
    background: "#fff",
    borderRadius: 18,
    boxShadow: "0 6px 32px rgba(80,80,180,0.10)",
    padding: 36,
    maxWidth: 900,
    width: "100%",
    margin: "0 16px",
    position: "relative",
  },
  backBtn: {
    position: "absolute",
    top: 18,
    left: 24,
    background: "none",
    border: "none",
    color: "#6366f1",
    fontWeight: 600,
    fontSize: 16,
    cursor: "pointer",
    padding: 0,
    outline: "none",
  },
  flexWrap: {
    display: "flex",
    flexDirection: "row",
    gap: 48,
    alignItems: "flex-start",
    className: "product-detail-flex",
  },
  imgCol: {
    minWidth: 240,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    className: "product-detail-img",
  },
  image: {
    width: 220,
    height: 220,
    objectFit: "contain",
    borderRadius: 14,
    background: "#f3f3f3",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  },
  infoCol: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 700,
    margin: 0,
    color: "#22223b",
    lineHeight: 1.2,
  },
  category: {
    fontSize: 15,
    color: "#6c63ff",
    background: "#f3f0ff",
    padding: "3px 12px",
    borderRadius: 8,
    alignSelf: "flex-start",
    fontWeight: 500,
    marginBottom: 2,
  },
  price: {
    fontSize: 22,
    fontWeight: 700,
    color: "#222",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  rating: {
    fontSize: 16,
    color: "#fbbf24",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
    marginBottom: 8,
  },
  desc: {
    fontSize: 16,
    color: "#444",
    margin: "12px 0",
    lineHeight: 1.5,
  },
  actionsRow: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    margin: "18px 0 0 0",
  },
  actionBtn: {
    padding: "10px 28px",
    border: "none",
    borderRadius: 8,
    fontSize: 16,
    cursor: "pointer",
    fontWeight: 600,
    background: "#6366f1",
    color: "#fff",
    transition: "all 0.2s",
    boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
    outline: "none",
  },
  center: {
    minHeight: "60vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    color: "#6366f1",
  },
};

export default ProductDetail;
