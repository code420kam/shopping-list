import { useCallback, useEffect, useRef, useState } from "react";
import {
  createItem,
  getItems,
  deleteItem as deleteItemApi,
  updateBought,
  updateItem as updateItemApi,
} from "../api/shoppingListApi";
import type { ShoppingItem } from "../api/types";

export interface UseShoppingListReturn {
  items: ShoppingItem[];
  loading: boolean;
  addLoading: boolean;
  pendingIds: Set<string>;
  error: string | null;
  loadItems: () => Promise<void>;
  addItem: (name: string, quantity: string) => Promise<void>;
  toggleItem: (item: ShoppingItem) => Promise<void>;
  deleteItem: (item: ShoppingItem) => Promise<void>;
  updateItem: (id: string, name: string, quantity: string) => Promise<void>;
  clearError: () => void;
}

export function useShoppingList(): UseShoppingListReturn {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [addLoading, setAddLoading] = useState(false);
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedItems = await getItems();
      if (isMountedRef.current) {
        setItems(fetchedItems);
      }
    } catch (err) {
      if (isMountedRef.current) {
        setError(err instanceof Error ? err.message : "Fehler beim Laden");
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  const addItem = useCallback(async (name: string, quantity: string) => {
    setAddLoading(true);
    setError(null);
    try {
      const created = await createItem(name, quantity);
      if (isMountedRef.current) {
        setItems((prev) => [created, ...prev]);
      }
    } catch (err) {
      if (isMountedRef.current) {
        setError(err instanceof Error ? err.message : "Fehler beim Erstellen");
      }
    } finally {
      if (isMountedRef.current) {
        setAddLoading(false);
      }
    }
  }, []);

  const updateItem = useCallback(
    async (id: string, name: string, quantity: string) => {
      setPendingIds((prev) => new Set(prev).add(id));

      try {
        const updated = await updateItemApi(id, name, quantity);
        if (isMountedRef.current) {
          setItems((prev) => prev.map((i) => (i._id === id ? updated : i)));
        }
      } catch (err) {
        if (isMountedRef.current) {
          setError(
            err instanceof Error ? err.message : "Fehler beim Aktualisieren",
          );
        }
      } finally {
        if (isMountedRef.current) {
          setPendingIds((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
          });
        }
      }
    },
    [],
  );

  const toggleItem = useCallback(async (item: ShoppingItem) => {
    const itemId = item._id;
    const newBought = !item.bought;

    setItems((prev) =>
      prev.map((i) => (i._id === itemId ? { ...i, bought: newBought } : i)),
    );

    setPendingIds((prev) => new Set(prev).add(itemId));

    try {
      const updated = await updateBought(itemId, newBought);
      if (isMountedRef.current) {
        setItems((prev) => prev.map((i) => (i._id === itemId ? updated : i)));
      }
    } catch (err) {
      if (isMountedRef.current) {
        setItems((prev) =>
          prev.map((i) =>
            i._id === itemId ? { ...i, bought: item.bought } : i,
          ),
        );
        setError(
          err instanceof Error ? err.message : "Fehler beim Aktualisieren",
        );
      }
    } finally {
      if (isMountedRef.current) {
        setPendingIds((prev) => {
          const next = new Set(prev);
          next.delete(itemId);
          return next;
        });
      }
    }
  }, []);

  const deleteItem = useCallback(async (item: ShoppingItem) => {
    const itemId = item._id;
    setItems((prev) => prev.filter((i) => i._id !== itemId));
    setPendingIds((prev) => new Set(prev).add(itemId));

    try {
      await deleteItemApi(itemId);
    } catch (err) {
      if (isMountedRef.current) {
        setItems((prev) => [item, ...prev]);
        setError(err instanceof Error ? err.message : "Fehler beim Löschen");
      }
    } finally {
      if (isMountedRef.current) {
        setPendingIds((prev) => {
          const next = new Set(prev);
          next.delete(itemId);
          return next;
        });
      }
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Initial load
  useEffect(() => {
    loadItems();
  }, [loadItems]);

  return {
    items,
    loading,
    addLoading,
    pendingIds,
    error,
    loadItems,
    addItem,
    toggleItem,
    deleteItem,
    updateItem,
    clearError,
  };
}
