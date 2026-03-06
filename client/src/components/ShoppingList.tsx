import {
  Card,
  CardContent,
  Checkbox,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography,
  CircularProgress,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { formatItemDisplay } from "@/shared/utils";
import type { ShoppingItem } from "@/api/types";
import styles from "../app/App.module.css";

interface ShoppingListProps {
  items: ShoppingItem[];
  loading: boolean;
  pendingIds: Set<string>;
  onToggle: (item: ShoppingItem) => void;
  onDelete: (item: ShoppingItem) => void;
}

export function ShoppingList({
  items,
  loading,
  pendingIds,
  onToggle,
  onDelete,
}: ShoppingListProps) {
  return (
    <Card className={styles.listCard} sx={{ mx: { xs: 0, sm: 0 } }}>
      <CardContent
        className={`${styles.cardContent} ${styles.cardContentDesktop}`}
      >
        <Typography variant="h6" sx={{ mb: 1 }}>
          Liste
        </Typography>

        {items.length === 0 && !loading ? (
          <Typography color="text.secondary">Noch keine Einträge.</Typography>
        ) : (
          <List dense className={styles.list}>
            {items.map((item) => (
              <ListItem
                key={item._id}
                className={`${styles.listItem} ${styles.listItemMobile}`}
                secondaryAction={
                  <IconButton
                    edge="end"
                    aria-label="delete"
                    onClick={() => void onDelete(item)}
                    size="small"
                    disabled={pendingIds.has(item._id)}
                  >
                    {pendingIds.has(item._id) ? (
                      <CircularProgress size={16} color="inherit" />
                    ) : (
                      <DeleteIcon fontSize="small" />
                    )}
                  </IconButton>
                }
              >
                <Checkbox
                  checked={item.bought}
                  onChange={() => void onToggle(item)}
                  size="small"
                  className={`${styles.checkbox} ${styles.checkboxMobile}`}
                  disabled={pendingIds.has(item._id)}
                />

                <ListItemText
                  primary={formatItemDisplay(item.name, item.quantity)}
                  secondary={new Date(item.createdAt).toLocaleString()}
                  sx={{
                    "& .MuiListItemText-primary": {
                      className: item.bought
                        ? `${styles.itemTextPrimary} ${styles.itemTextPrimaryBought} ${styles.itemTextPrimaryMobile}`
                        : `${styles.itemTextPrimary} ${styles.itemTextPrimaryMobile}`,
                    },
                    "& .MuiListItemText-secondary": {
                      className: `${styles.itemTextSecondary} ${styles.itemTextSecondaryMobile}`,
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}
