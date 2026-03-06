// Combines quantity and unit into a formatted string
export function formatQuantity(quantity: string, unit: string): string {
  const quantityText = quantity.trim();
  return quantityText && unit ? `${quantityText} ${unit}` : quantityText;
}

// Formats an item name with quantity prefix
export function formatItemDisplay(name: string, quantity: string): string {
  return quantity ? `${quantity} ${name}` : name;
}

// Gets error message from unknown error
export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unbekannter Fehler";
}

// Calculates the count of unbought items
export function getOpenItemsCount(items: Array<{ bought: boolean }>): number {
  return items.filter((item) => !item.bought).length;
}

// Combines two quantities intelligently
export function combineQuantities(q1: string, q2: string): string {
  if (!q1) return q2;
  if (!q2) return q1;

  const parseQuantity = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return { num: 0, unit: "" };

    const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);
    if (match) {
      const num = parseFloat(match[1]);
      const unit = match[2].trim();
      return { num, unit: unit || "" };
    }

    return { num: 1, unit: trimmed };
  };

  const p1 = parseQuantity(q1);
  const p2 = parseQuantity(q2);

  const unit1 = p1.unit.toLowerCase();
  const unit2 = p2.unit.toLowerCase();

  if (unit1 === unit2 && p1.unit) {
    const total = p1.num + p2.num;
    return total === 1 && p1.num === 1
      ? `${total} ${p1.unit}`
      : `${total} ${p1.unit}`;
  }
  return `${q1} + ${q2}`;
}
