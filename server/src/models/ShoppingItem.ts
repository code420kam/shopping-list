import { Schema, model, InferSchemaType } from "mongoose";

const shoppingItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    bought: { type: Boolean, default: false },
    quantity: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export type ShoppingItem = InferSchemaType<typeof shoppingItemSchema>;
export default model("ShoppingItem", shoppingItemSchema);
