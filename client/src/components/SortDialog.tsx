import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    FormControl,
    Select,
    MenuItem,
    SelectChangeEvent,
} from "@mui/material";

interface SortDialogProps {
    open: boolean;
    onClose: () => void;
    onApply: (sort: string) => void;
    preselectedSort?: string;
  }

export const SortDialog = ({
    open,
    onClose,
    onApply,
    preselectedSort,
}: SortDialogProps) => {
    const [selected, setSelected] = React.useState<string>(preselectedSort || "");

    React.useEffect(() => {
        setSelected(preselectedSort || "");
      }, [open, preselectedSort]); 

    const options = [
        { value: "mostViewed", label: "Most Viewed" },
        { value: "popular", label: "Most Popular" },
        { value: "mostComments", label: "Most Comments" },
        { value: "mostRecent", label: "Latest" },
    ];
    const handleApply = () => {
        onApply(selected);
        onClose();
    };

    const handleChange = (event: SelectChangeEvent) => {
        setSelected(event.target.value);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth>
            <DialogTitle>Sort By</DialogTitle>
            <DialogContent>
                <FormControl fullWidth>
                    <Select
                        labelId="sort-select-label"
                        id="sort-select"
                        value={selected}
                        color="secondary"
                        onChange={handleChange}
                    >
                        {options.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="secondary" sx={{ marginRight: 1 }}>Cancel</Button>
                <Button variant="contained" onClick={handleApply} disabled={!selected} sx={{ backgroundColor: "secondary.dark", color: "common.white" }}>
                    Apply
                </Button>
            </DialogActions>
        </Dialog>
    );
};