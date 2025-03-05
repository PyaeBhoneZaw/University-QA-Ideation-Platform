import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import { CustomConfirmDialog } from "../styles/customStyles";

interface ConfirmationDialogProps {
    open: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmationDialog = ({ open, title, message, onConfirm, onCancel }: ConfirmationDialogProps) => {
    return (
        <CustomConfirmDialog open={open} onClose={onCancel}>
            <DialogTitle>{title}</DialogTitle>
            <DialogContent>{message}</DialogContent>
            <DialogActions>
                <Button onClick={onCancel} color="secondary" variant="contained">
                    Cancel
                </Button>
                <Button onClick={onConfirm} variant="contained" sx={{ backgroundColor: "#dc3545", color: "white" }}>
                    Delete
                </Button>
            </DialogActions>
        </CustomConfirmDialog>
    );
};

export default ConfirmationDialog;