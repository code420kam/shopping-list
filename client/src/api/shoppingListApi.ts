import type { ShoppingItem } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE ?? "/api/items";

async function assertOk(res: Response) {
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(msg || `Request failed: ${res.status}`);
  }
}

export async function getItems(): Promise<ShoppingItem[]> {
  const res = await fetch(API_BASE);
  await assertOk(res);
  return res.json();
}

export async function createItem(
  name: string,
  quantity?: string,
): Promise<ShoppingItem> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, quantity: quantity || "" }),
  });
  await assertOk(res);
  return res.json();
}

export async function updateBought(
  id: string,
  bought: boolean,
): Promise<ShoppingItem> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ bought }),
  });
  await assertOk(res);
  return res.json();
}

export async function updateItem(
  id: string,
  name: string,
  quantity: string,
): Promise<ShoppingItem> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, quantity }),
  });
  await assertOk(res);
  return res.json();
}

export async function deleteItem(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  await assertOk(res);
}
