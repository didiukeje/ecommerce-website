export const STORE_NAME = "Pebbles Hovers";
export const STORE_TAGLINE = "Shop everyday essentials with clear stock and simple ordering.";
export const STORE_PHONE = "+234 800 000 0000";
export const STORE_EMAIL = "hello@pebbleshovers.com";
export const STORE_ADDRESS = "Lagos, Nigeria";

export const BANK_DETAILS = {
  bank: "Zenith Bank",
  accountName: "Pebbles Hovers",
  accountNumber: "1234567890",
};

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;

export const PAYMENT_STATUSES = ["UNPAID", "PAID", "REFUNDED"] as const;

export const STOCK_TYPES = [
  "RECEIVED",
  "SOLD",
  "RETURN",
  "DAMAGED",
  "ADJUSTMENT",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];
export type StockType = (typeof STOCK_TYPES)[number];
