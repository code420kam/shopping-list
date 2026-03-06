import { Router } from "express";
import ShoppingItem, {
  type ShoppingItem as ShoppingItemDocument,
} from "../models/ShoppingItem";
import type { ShoppingItemDTO } from "../types/ShoppingItem";

const router = Router();

function toDTO(doc: ShoppingItemDocument & { _id: any }): ShoppingItemDTO {
  return {
    _id: String(doc._id),
    name: doc.name,
    bought: doc.bought,
    createdAt: doc.createdAt?.toISOString?.() ?? new Date().toISOString(),
    quantity: doc.quantity || "",
  };
}

// GET /items
router.get("/", async (_req, res) => {
  const items = await ShoppingItem.find().sort({ createdAt: -1 });
  res.json(items.map(toDTO));
});

// POST /items
router.post("/", async (req, res) => {
  const { name, quantity } = req.body as { name?: string; quantity?: string };
  if (!name?.trim()) return res.status(400).json({ message: "name required" });

  const created = await ShoppingItem.create({
    name: name.trim(),
    quantity: quantity?.trim() || "",
  });
  res.status(201).json(toDTO(created));
});

// PUT /items/:id
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { bought, name, quantity } = req.body as {
    bought?: boolean;
    name?: string;
    quantity?: string;
  };

  const update: any = {};
  if (bought !== undefined) update.bought = Boolean(bought);
  if (name !== undefined) update.name = name.trim();
  if (quantity !== undefined) update.quantity = quantity?.trim() || "";

  const updated = await ShoppingItem.findByIdAndUpdate(
    id,
    { $set: update },
    { new: true },
  );

  if (!updated) return res.status(404).json({ message: "not found" });
  res.json(toDTO(updated));
});

// DELETE /items/:id
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const deleted = await ShoppingItem.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: "not found" });
  res.status(204).send();
});

export default router;
