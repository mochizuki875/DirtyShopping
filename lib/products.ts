export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Vintage T-Shirt",
    price: 29.99,
    description: "A cool vintage style t-shirt.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    name: "Denim Jeans",
    price: 59.99,
    description: "Classic blue denim jeans.",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    name: "Sneakers",
    price: 89.99,
    description: "Comfortable running sneakers.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    name: "Cap",
    price: 19.99,
    description: "Stylish baseball cap.",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "5",
    name: "Backpack",
    price: 49.99,
    description: "Durable backpack for everyday use.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "6",
    name: "Sunglasses",
    price: 129.99,
    description: "Premium sunglasses with UV protection.",
    image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80",
  },
];
