import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { formatQuantity } from "@/shared/utils";
import styles from "../app/App.module.css";

interface AddItemFormProps {
  onAdd: (name: string, quantity: string) => Promise<void>;
  loading: boolean;
  addLoading: boolean;
}

export function AddItemForm({ onAdd, loading, addLoading }: AddItemFormProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    const combinedQuantity = formatQuantity(quantity, unit);

    setName("");
    setQuantity("");
    setUnit("");
    await onAdd(trimmed, combinedQuantity);
  }

  return (
    <Card className={styles.card} sx={{ mx: { xs: 0, sm: 0 } }}>
      <CardContent
        className={`${styles.cardContent} ${styles.cardContentDesktop}`}
      >
        <Typography variant="h6" sx={{ mb: 2 }}>
          Neues Produkt
        </Typography>

        <Box component="form" onSubmit={handleSubmit} className={styles.form}>
          <TextField
            fullWidth
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setName(e.target.value)
            }
            label="Produktname"
            placeholder='z. B. "Butter"'
            disabled={loading || addLoading}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            value={quantity}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setQuantity(e.target.value)
            }
            label="Menge"
            placeholder='z. B. "500"'
            disabled={loading || addLoading}
            type="number"
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Einheit</InputLabel>
            <Select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              label="Einheit"
              disabled={loading || addLoading}
            >
              <MenuItem value="">
                <em>Keine</em>
              </MenuItem>
              <MenuItem value="Stück">Stück</MenuItem>
              <MenuItem value="g">g</MenuItem>
              <MenuItem value="kg">kg</MenuItem>
            </Select>
          </FormControl>
          <Button
            type="submit"
            variant="contained"
            startIcon={
              addLoading ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <AddIcon />
              )
            }
            disabled={loading || !name.trim() || addLoading}
            className={`${styles.submitButton} ${styles.submitButtonMobile}`}
            sx={{ width: { xs: 1, sm: "auto" } }}
          >
            Hinzufügen
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
