import { Snackbar, Alert } from "@mui/material";

import styles from "../app/App.module.css";

interface ErrorSnackbarProps {
  error: string | null;
  onClear: () => void;
}

export function ErrorSnackbar({ error, onClear }: ErrorSnackbarProps) {
  return (
    <Snackbar
      open={Boolean(error)}
      autoHideDuration={3500}
      onClose={onClear}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "center",
      }}
      className={`${styles.snackbar} ${styles.snackbarDesktop}`}
    >
      <Alert
        severity="error"
        onClose={onClear}
        className={`${styles.snackbarAlert} ${styles.snackbarAlertDesktop}`}
      >
        {error}
      </Alert>
    </Snackbar>
  );
}
