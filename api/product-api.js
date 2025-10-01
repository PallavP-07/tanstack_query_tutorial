const  baseUrl = "https://fakestoreapi.com";

export const fetchProducts = async () => {
  const response = await fetch(`${baseUrl}/products`);
  if (!response.ok) throw new Error("Network response was not ok");
  return response.json();
}

export const fetchProductById = async (id) => {
  const response = await fetch(`${baseUrl}/products/${id}`);
  if (!response.ok) throw new Error("Network response was not ok");
  return response.json();
}