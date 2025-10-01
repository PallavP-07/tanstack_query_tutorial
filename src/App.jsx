import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Home from "./Home";
import Cart from "./Cart";
import ProductDetail from "./ProductDetail";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useProductsQuery } from "../api/react_query";
const queryClient = new QueryClient();





const ProductsRoute = () => {
  const { data, isLoading, isError, error } = useProductsQuery();
 
  if (isError) {
    return <div>Error: {error.message}</div>;
  }
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return <Home productData={data} />;
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<ProductsRoute />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/product-detail/:id" element={<ProductDetail />} />
          </Routes>
        </div>
        <ReactQueryDevtools initialIsOpen={false} />
      </Router>
    </QueryClientProvider>
  );
};

export default App;
