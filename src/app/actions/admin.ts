"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { loginAdmin, logoutAdmin, requireAdmin } from "@/lib/auth";
import { applyStockChange, deductOrderStock, restoreOrderStock } from "@/lib/inventory";
import { nairaToKobo } from "@/lib/money";
import type { OrderStatus, PaymentStatus, StockType } from "@/lib/constants";
import { redirect } from "next/navigation";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function adminLogin(formData: FormData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const result = await loginAdmin(email, password);
  if (!result.ok) return result;
  redirect("/admin");
}

export async function adminLogout() {
  await logoutAdmin();
  redirect("/admin/login");
}

export async function saveCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const image = String(formData.get("image") || "").trim();
  if (!name || !description || !image) return { ok: false as const, error: "All category fields are required." };
  const slug = slugify(name);
  if (id) {
    await prisma.category.update({ where: { id }, data: { name, description, image, slug } });
  } else {
    await prisma.category.create({ data: { name, description, image, slug } });
  }
  revalidatePath("/");
  revalidatePath("/admin/categories");
  return { ok: true as const };
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const count = await prisma.product.count({ where: { categoryId: id } });
  if (count > 0) return { ok: false as const, error: "Remove or move products in this category first." };
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
  return { ok: true as const };
}

export async function saveProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const image = String(formData.get("image") || "").trim();
  const categoryId = String(formData.get("categoryId") || "");
  const priceNaira = Number(formData.get("priceNaira"));
  const lowStockThreshold = Number(formData.get("lowStockThreshold") || 5);
  const isActive = String(formData.get("isActive") || "true") === "true";
  if (!name || !description || !image || !categoryId || Number.isNaN(priceNaira)) {
    return { ok: false as const, error: "Please complete all product fields." };
  }
  const data = {
    name,
    slug: slugify(name),
    description,
    image,
    categoryId,
    priceKobo: nairaToKobo(priceNaira),
    lowStockThreshold,
    isActive,
  };
  if (id) {
    await prisma.product.update({ where: { id }, data });
  } else {
    await prisma.product.create({ data: { ...data, stock: 0 } });
  }
  revalidatePath("/");
  revalidatePath("/admin/products");
  return { ok: true as const };
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const used = await prisma.orderItem.count({ where: { productId: id } });
  if (used > 0) {
    await prisma.product.update({ where: { id }, data: { isActive: false } });
  } else {
    await prisma.stockMovement.deleteMany({ where: { productId: id } });
    await prisma.product.delete({ where: { id } });
  }
  revalidatePath("/admin/products");
  return { ok: true as const };
}

export async function recordStock(formData: FormData) {
  await requireAdmin();
  const productId = String(formData.get("productId") || "");
  const type = String(formData.get("type") || "RECEIVED") as StockType;
  const quantity = Number(formData.get("quantity"));
  const note = String(formData.get("note") || "").trim();
  try {
    await applyStockChange({ productId, type, quantity, note: note || undefined });
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Could not update stock." };
  }
  revalidatePath("/admin/inventory");
  revalidatePath("/admin");
  return { ok: true as const };
}

export async function updateOrder(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "") as OrderStatus;
  const paymentStatus = String(formData.get("paymentStatus") || "") as PaymentStatus;
  const order = await prisma.order.findUnique({ where: { id } });
  if (!order) return { ok: false as const, error: "Order not found." };

  try {
    const confirming = status !== "PENDING" && status !== "CANCELLED" && !order.stockDeducted;
    const cancelling = status === "CANCELLED" && order.status !== "CANCELLED";
    if (confirming) await deductOrderStock(id);
    if (cancelling) await restoreOrderStock(id, "Order cancelled");
    await prisma.order.update({
      where: { id },
      data: { status, paymentStatus },
    });
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Could not update order." };
  }
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  return { ok: true as const };
}
