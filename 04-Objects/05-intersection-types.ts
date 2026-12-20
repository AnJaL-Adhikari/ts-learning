// Intersection Types
type Product = {
    name: string;
    quantity: number;
};

type Price = {
    rate: number;
    profit: number;
};

type ProductPrice = Product & Price;

const order: ProductPrice = {
    name: "Pencil",
    quantity: 10,
    rate: 10,
    profit: 2
};

console.log(
    `Name: ${order.name} Quantity: ${order.quantity} Rate: ${order.rate} Profit: ${order.profit}`
);