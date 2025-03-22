import { useEffect, useState } from "react";
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { CustomTextField, CustomDialog } from "../../styles/customStyles";
import { useTheme } from "@mui/material/styles";

interface EntityDialogProps<T> {
  mode: "add" | "edit"; 
  itemData?: T | null; 
  open: boolean; 
  onClose: () => void; 
  onSave: () => void;
  title: string;
  fields: {
    name: string;
    placeholder: string;
  };
  onCreate: (value: string, onClose: () => void) => Promise<void>;
  onEdit: (id: number, value: string, onClose: () => void) => Promise<void>;
  loading: boolean;
}


const EntityDialog = <T extends { id: number; name: string }>({
    mode,
    itemData,
    open,
    onClose,
    onSave,
    title,
    fields,
    onCreate,
    onEdit,
    loading,
  }: EntityDialogProps<T>) => {
    const [value, setValue] = useState<string>(itemData?.name || ""); 
    const theme = useTheme();
  
    useEffect(() => {
      if (open && itemData) {
        setValue(itemData.name);
      } else {
        setValue("");
      }
    }, [open, itemData]);
  
    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!value.trim()) return;
  
      if (mode === "add") {
        await onCreate(value, onClose); 
      } else if (mode === "edit" && itemData) {
        await onEdit(itemData.id, value, onClose);
      }
      onSave();
    };
  
    return (
      <CustomDialog
        open={open}
        onClose={onClose}
        slotProps={{
          paper: {
            component: "form",
            onSubmit: async (e: React.FormEvent<HTMLFormElement>) => {
              await handleSave(e);
            },
          },
        }}
      >
        {/* Title */}
        <DialogTitle
          fontFamily={theme.typography.fontFamily[1]}
          sx={{
            fontWeight: "bold",
            color: "secondary.main",
          }}
        >
          {title}
        </DialogTitle>
  
        {/* Content */}
        <DialogContent dividers>
          <Box display="flex" justifyContent="center" alignItems="center" gap={2}>
            <CustomTextField
              required
              color="secondary"
              margin="dense"
              fullWidth
              hiddenLabel
              variant="outlined"
              size="small"
              name="name"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={fields.placeholder}
            />
          </Box>
        </DialogContent>
  
        {/* Actions */}
        <DialogActions>
          <Button
            type="submit"
            sx={{
              borderRadius: 2,
            }}
            color="secondary"
            variant="contained"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </Button>
          <Button
            sx={{
              borderRadius: 2,
              backgroundColor: "#A1A1A1",
              color: "#FFFFFF",
              "&:hover": { backgroundColor: "#777" },
            }}
            onClick={onClose}
            color="secondary"
          >
            Cancel
          </Button>
        </DialogActions>
      </CustomDialog>
    );
  };
  
  export default EntityDialog;