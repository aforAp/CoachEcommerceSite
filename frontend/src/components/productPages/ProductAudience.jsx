const PRODUCTS_URL = "/data/products.json";

export async function loadProductsByAudience() {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error(`Failed to load products: ${response.status} ${response.statusText}`);
  }

  const products = await response.json();
  if (!Array.isArray(products)) {
    throw new TypeError("Expected products.json to contain an array.");
  }

  const men = products.filter((product) => product.gender === "men");
  const women = products.filter((product) => product.gender === "women");

  if (men.length + women.length !== products.length) {
    throw new TypeError("Products must have a gender of 'men' or 'women'. Regenerate products.json.");
  }

  return { men, women };
}
