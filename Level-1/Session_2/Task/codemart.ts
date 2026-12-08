/*
 * Part 0 - The Buggy JavaScript
 *
 * function calculateOrderTotal(items, discount) {
 *   let total = 0;
 *   for (const item of items) {
 *     total += item.price * item.quantity;
 *   }
 *   return total - discount;
 * }
 *
 * const order = {
 *   customer: "Layla",
 *   items: [
 *     { price: "250 EGP", quantity: 2 },
 *     { price: 100, quantity: 1 },
 *   ],
 * };
 *
 * console.log(calculateOrderTotal(order.items, "50"));
 * console.log(order.shippingAddress.city);
 */

// ============================================================
// Part 1 - Add Types
// ============================================================

// function calculateOrderTotal(
//   items: { price: number; quantity: number }[],
//   discount: number
// ): number {
//   let total = 0;
//   for (const item of items) {
//     total += item.price * item.quantity;
//   }
//   return total - discount;
// }

// const order = {
//   customer: "Layla",
//   items: [
//     { price: "250 EGP", quantity: 2 },
//     { price: 100, quantity: 1 },
//   ],
// };

// console.log(calculateOrderTotal(order.items, "50"));
// console.log(order.shippingAddress.city);

// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";

function canCancelOrder(status: OrderStatus): boolean {
  return status === "pending" || status === "shipped";
}

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));

// console.log(canCancelOrder("refunded"));

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [number, number];

const bin: WarehouseBin = [4, 12];
console.log(bin);

// const badBin: WarehouseBin = [12, "A"];

// ============================================================
// Part 4 - Products and Orders
// ============================================================

// a) Interfaces //

interface Product {
  id: string;
  name: string;
  price: number;
  costPrice: number;
}

interface OrderItem {
  product: Product;
  quantity: number;
}

interface Order {
  id: string;
  customer: string;
  items: OrderItem[];
  status: OrderStatus;
  shippedAt?: string;
  readonly createdAt: string;
}

// b) Create some data //

const product: Product = {
  id: "101",
  name: "Keyboard",
  price: 1000,
    costPrice: 100, // yeah i am greedy
};

const pendingOrder: Order = {
  id: "11",
  customer: "Layla",
  status: "pending",
  createdAt: new Date().toISOString(),
  items: [{ product: product, quantity: 2 }],
};

// c) Ship it //

pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);

// pendingOrder.status = "refunded";

// d) Test `readonly` //

// pendingOrder.createdAt = "2020-01-01";

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0): number {
  let total = 0;
  for (const item of items) {
    total += item.product.price * item.quantity;
  }
  return total - discount;
}

console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================

const products: Product[] = [product];

function findProductById(id: string | number): Product | undefined {
  if (typeof id === "number") {
    id = String(id);
  }
  return products.find((product) => product.id === id);
}

const found1 = findProductById("101");
const found2 = findProductById(101);
console.log(found1);
console.log(found2);

const not_found = findProductById("999");
if (not_found) {
  console.log(not_found.name);
} else {
  console.log("Product not found");
}

// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(arr: T[]): T | undefined {
  return arr.length > 0 ? arr[0] : undefined;
}

console.log(getFirst(pendingOrder.items));
console.log(getFirst(["a", "b", "c"]));
console.log(getFirst([]));

interface ApiResponse<T> {
  data: T;
  message: string;
}

const orderResponse: ApiResponse<Order> = {
  data: pendingOrder,
  message: "Order loaded",
};

const productResponse: ApiResponse<Product> = {
  data: product,
  message: "Product loaded",
};

console.log(orderResponse);
console.log(productResponse);

// const badResponse: ApiResponse<Order> = { data: "hello", message: "oops" };

// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product, "id">;
type ProductPreview = Pick<Product, "id" | "name">;
type ProductUpdate = Partial<Omit<Product, "id">>;
type PublicProduct = Omit<Product, "costPrice">;

const newProduct: NewProduct = { name: "rtx 5090", price: 40000, costPrice: 5000 }; // Again I am greedy
const preview: ProductPreview = { id: "101", name: "Keyboard" };
const update: ProductUpdate = { price: 1600 };
const publicProduct: PublicProduct = { id: "101", name: "Keyboard", price: 1500 };

console.log(newProduct);
console.log(preview);
console.log(update);
console.log(publicProduct);

function createProduct(input: NewProduct): Product {
  return { id: String(Date.now()), ...input };
}

console.log(createProduct(newProduct));

function updateProduct(product: Product, changes: ProductUpdate): Product {
  return { ...product, ...changes };
}

const updatedProduct = updateProduct(product, { price: 1600 });
console.log(product);
console.log(updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
  const { costPrice, ...rest } = product;
  return rest;
}

const safeProduct = toPublicProduct(product);
console.log(safeProduct);

// console.log(safeProduct.costPrice);

export {};
