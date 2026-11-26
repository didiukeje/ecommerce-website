"use server";

import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/inventory";
import { revalidatePath } from "next/cache";

type CartLine = { productId: string; quantity: number };

export async function placeOrder(formData: FormData) {
  const customerName = String(formData.get("customerName") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const deliveryMethod = String(formData.get("deliveryMethod") || "DELIVERY");
  const paymentMethod = String(formData.get("paymentMethod") || "PAY_ON_DELIVERY");
  const notes = String(formData.get("notes") || "").trim();
  const cartRaw = String(formData.get("cart") || "[]");

  if (!customerName || !email || !phone || !address || !city) {
    return { ok: false as const, error: "Please complete all required customer details." };
  }

  let cart: CartLine[] = [];
  try {
    cart = JSON.parse(cartRaw);
  } catch {
    return { ok: false as const, error: "Your cart could not be read. Please try again." };
  }

  if (!Array.isArray(cart) || cart.length === 0) {
    return { ok: false as const, error: "Your cart is empty." };
  }

  const productIds = cart.map((line) => line.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, isActive: true },
  });

  const items = [];
  let totalKobo = 0;
  for (const line of cart) {
    const product = products.find((item) => item.id === line.productId);
    const quantity = Number(line.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1) {
      return { ok: false as const, error: "One of the items in your cart is no longer available." };
    }
    if (product.stock < quantity) {
      return { ok: false as const, error: `${product.name} only has ${product.stock} left in stock.` };
    }
    items.push({
      productId: product.id,
      name: product.name,
      priceKobo: product.priceKobo,
      quantity,
    });
    totalKobo += product.priceKobo * quantity;
  }

  const order = await prisma.order.create({
    data: {
      orderNumber: generateOrderNumber(),
      customerName,
      email,
      phone,
      address,
      city,
      deliveryMethod,
      paymentMethod,
      notes: notes || null,
      totalKobo,
      items: { create: items },
    },
  });

  revalidatePath("/admin");
  return { ok: true as const, orderNumber: order.orderNumber };
}

export async function sendContactMessage(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();
  if (!name || !email || !message) {
    return { ok: false as const, error: "Name, email, and message are required." };
  }
  await prisma.contactMessage.create({
    data: { name, email, phone: phone || null, message },
  });
  revalidatePath("/admin/messages");
  return { ok: true as const };
}
