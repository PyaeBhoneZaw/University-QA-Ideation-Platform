import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { CustomConfirmDialog } from "../styles/customStyles";
import { useCategoryStore } from "../stores/useCategoriesStore";

interface ConfirmationDialogProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationDialog = ({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmationDialogProps) => {
  const { categoryLoading } = useCategoryStore();
  return (
    <CustomConfirmDialog open={open} onClose={onCancel}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>{message}</DialogContent>
      <DialogActions>
        <Button onClick={onCancel} color="secondary" variant="contained">
          Cancel
        </Button>
        <Button
          disabled={categoryLoading}
          onClick={onConfirm}
          variant="contained"
          sx={{ backgroundColor: "#dc3545", color: "white" }}
        >
          {categoryLoading ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </CustomConfirmDialog>
  );
};

export default ConfirmationDialog;
