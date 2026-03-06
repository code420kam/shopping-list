import { useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Container,
  Toolbar,
  Typography,
  Chip,
  Snackbar,
  Alert,
} from "@mui/material";
import { useShoppingList } from "@/hooks/useShoppingList";
import { combineQuantities } from "@/shared/utils";
import { AddItemForm } from "@/components/AddItemForm";
import { ShoppingList } from "@/components/ShoppingList";
import { ErrorSnackbar } from "@/components/ErrorSnackbar";
import styles from "./App.module.css";

export default function App() {
  const [info, setInfo] = useState<string | null>(null);

  const {
    items,
    loading,
    addLoading,
    pendingIds,
    error,
    addItem,
    toggleItem,
    deleteItem,
    updateItem,
    clearError,
  } = useShoppingList();

  const clearInfo = () => setInfo(null);

  const handleAdd = async (name: string, quantity: string) => {
    const existing = items.find(
      (item) => item.name.trim().toLowerCase() === name.trim().toLowerCase(),
    );
    if (existing) {
      // Addiere Mengen
      const combinedQuantity = combineQuantities(
        existing.quantity ?? "",
        quantity,
      );
      await updateItem(existing._id, existing.name, combinedQuantity);
      setInfo("Dieser Eintrag existiert bereits. Menge wurde hinzugefügt.");
    } else {
      await addItem(name, quantity);
    }
  };

  const openCount = useMemo(
    () => items.filter((i) => !i.bought).length,
    [items],
  );

  return (
    <Box className={styles.app}>
      <AppBar position="sticky" elevation={0} className={styles.appBar}>
        <Toolbar className={`${styles.toolbar} ${styles.toolbarDesktop}`}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Einkaufsliste
          </Typography>
          <Chip
            label={
              loading ? "Lade..." : `Offen: ${openCount} / ${items.length}`
            }
            color="secondary"
            variant="filled"
            size="small"
            sx={{ display: { xs: "none", sm: "inline-flex" } }}
          />
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="sm"
        className={`${styles.container} ${styles.containerDesktop}`}
      >
        <AddItemForm
          onAdd={handleAdd}
          loading={loading}
          addLoading={addLoading}
        />

        <ShoppingList
          items={items}
          loading={loading}
          pendingIds={pendingIds}
          onToggle={toggleItem}
          onDelete={deleteItem}
        />
      </Container>

      <ErrorSnackbar error={error} onClear={clearError} />

      {info && (
        <Snackbar
          open={Boolean(info)}
          autoHideDuration={2000}
          onClose={clearInfo}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
          className={`${styles.snackbar} ${styles.snackbarDesktop}`}
        >
          <Alert
            severity="info"
            onClose={clearInfo}
            className={`${styles.snackbarAlert} ${styles.snackbarAlertDesktop}`}
          >
            {info}
          </Alert>
        </Snackbar>
      )}
    </Box>
  );
}
