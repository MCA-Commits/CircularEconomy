export const initialItems = [
  {
    id: "chair-01",
    name: "Refurbished Oak Chair",
    detail: "Restored furniture · Excellent",
    price: 1850,
    quantity: 1,
    icon: "🪑",
    color: "sand",
  },
  {
    id: "lamp-02",
    name: "Upcycled Glass Lamp",
    detail: "Handmade · Like new",
    price: 920,
    quantity: 2,
    icon: "💡",
    color: "mint",
  },
];

export const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);