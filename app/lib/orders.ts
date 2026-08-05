import { promises as fs } from "node:fs";
import path from "node:path";

export type OrderPaymentStatus = "unpaid" | "pending" | "paid" | "failed";
export type OrderFulfillmentStatus =
  | "new"
  | "processing"
  | "ready"
  | "delivered"
  | "cancelled";

export type OrderLine = {
  id: string;
  name: string;
  unitPriceRWF: number;
  quantity: number;
};

export type DeliveryInfo = {
  fullName: string;
  phone: string;
  addressLine: string;
  deliveryNotes?: string;
  gps?: { lat: number; lng: number; accuracy?: number };
};

export type Order = {
  orderId: string;
  createdAt: string;
  payeeCode: string;
  payerPhone?: string;
  paymentReference: string;
  paymentStatus: OrderPaymentStatus;
  fulfillmentStatus: OrderFulfillmentStatus;
  totalRWF: number;
  lines: OrderLine[];
  delivery: DeliveryInfo;
};

type OrdersFile = { orders: Order[] };

function getOrdersPath() {
  return path.join(process.cwd(), "data", "orders.json");
}

async function readOrdersFile(): Promise<OrdersFile> {
  const filePath = getOrdersPath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as OrdersFile;
    return { orders: Array.isArray(parsed.orders) ? parsed.orders : [] };
  } catch {
    return { orders: [] };
  }
}

async function writeOrdersFile(data: OrdersFile) {
  const filePath = getOrdersPath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export async function listOrders(): Promise<Order[]> {
  const data = await readOrdersFile();
  return data.orders.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function createOrder(input: Omit<Order, "createdAt">): Promise<Order> {
  const data = await readOrdersFile();
  const created: Order = { ...input, createdAt: new Date().toISOString() };
  data.orders.unshift(created);
  await writeOrdersFile(data);
  return created;
}

export async function updateOrder(
  orderId: string,
  patch: Partial<Pick<Order, "paymentStatus" | "fulfillmentStatus">>,
): Promise<Order | null> {
  const data = await readOrdersFile();
  const idx = data.orders.findIndex((o) => o.orderId === orderId);
  if (idx === -1) return null;
  data.orders[idx] = { ...data.orders[idx], ...patch };
  await writeOrdersFile(data);
  return data.orders[idx];
}

