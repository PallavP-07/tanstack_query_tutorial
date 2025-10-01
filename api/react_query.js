import { useQuery } from "@tanstack/react-query";
import { fetchProductById, fetchProducts } from "./product-api";

export function useProductsQuery() {
  return useQuery({
    queryKey: ["products"], // unique key for the query
    queryFn: fetchProducts, // function that fetches the data
    refetchOnMount: true, // refetch data when component mounts
    // staleTime: 4000, data considered fresh for 4 seconds
    // refetchInterval: 1000, call api after every 1 second
    // refetchIntervalInBackground: true, // continue to fetch data in background when tab is inactive
  });
};

export function useProductByIdQuery(id) {
  return useQuery({
    queryKey: ["product", id], // 
    queryFn: () => fetchProductById(id), // function that fetches the data
    enabled: !!id, // only run the query if id is provided
    refetchOnMount: true, // refetch data when component mounts
  });
}