import { prisma } from "./prisma";
import type { StockType } from "./constants";

export async function applyStockChange(options: {
  productId: string;
  type: StockType;
  quantity: number;
  note?: string;
  orderId?: string;
}) {
  const { productId, type, quantity, note, orderId } = options;
  if (!Number.isInteger(quantity) || quantity === 0) {
    throw new Error("Quantity must be a non-zero whole number.");
  }

  const signed =
    type === "RECEIVED" || type === "RETURN"
      ? Math.abs(quantity)
      : type === "SOLD" || type === "DAMAGED"
        ? -Math.abs(quantity)
        : quantity;

  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUnique({ where: { id: productId } });
    if (!product) throw new Error("Product not found.");
    const next = product.stock + signed;
    if (next < 0) throw new Error("This change would take stock below zero.");
    await tx.product.update({
      where: { id: productId },
      data: { stock: next },
    });
    return tx.stockMovement.create({
      data: {
        productId,
        type,
        quantity: signed,
        note,
        orderId,
      },
    });
  });
}

export async function deductOrderStock(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order) throw new Error("Order not found.");
  if (order.stockDeducted) return order;

  await prisma.$transaction(async (tx) => {
    for (const item of order.items) {
      const product = await tx.product.findUnique({ where: { id: item.productId } });
      if (!product) throw new Error(`Missing product for ${item.name}.`);
      if (product.stock < item.quantity) {
        throw new Error(`${product.name} only has ${product.stock} left.`);
      }
      await tx.product.update({
        where: { id: product.id },
        data: { stock: product.stock - item.quantity },
      });
      await tx.stockMovement.create({
        data: {
          productId: product.id,
          type: "SOLD",
          quantity: -item.quantity,
          note: `Sold on order ${order.orderNumber}`,
          orderId: order.id,
        },
      });
    }
    await tx.order.update({
      where: { id: order.id },
      data: { stockDeducted: true },
    });
  });

  return prisma.order.findUnique({ where: { id: orderId } });
}

export async function restoreOrderStock(orderId: string, reason: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order) throw new Error("Order not found.");
  if (!order.stockDeducted) return order;

  await prisma.$transaction(async (tx) => {
    for (const item of order.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { increment: item.quantity } },
      });
      await tx.stockMovement.create({
        data: {
          productId: item.productId,
          type: "RETURN",
          quantity: item.quantity,
          note: `${reason} for order ${order.orderNumber}`,
          orderId: order.id,
        },
      });
    }
    await tx.order.update({
      where: { id: order.id },
      data: { stockDeducted: false },
    });
  });

  return prisma.order.findUnique({ where: { id: orderId } });
}

export function generateOrderNumber() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `UM-${stamp}-${rand}`;
}
