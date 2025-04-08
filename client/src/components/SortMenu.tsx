import React, { useRef, useState } from "react";
import {
  IconButton,
  Popper,
  ClickAwayListener,
  Paper,
  Typography,
  Button,
  FormControl,
  Select,
  MenuItem,
  Box,
  InputLabel,
  useMediaQuery,
} from "@mui/material";
import SortSharpIcon from "@mui/icons-material/SortSharp";
import theme from "../theme/theme";

interface SortMenuProps {
  onApply: (sort: string) => void;
  preselectedSort?: string;
}

export const SortMenu = ({ onApply, preselectedSort = "" }: SortMenuProps) => {
  const [selected, setSelected] = useState<string>(preselectedSort);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const selectOpenRef = useRef(false);

  const options = [
    { value: "mostViewed", label: "Most Viewed" },
    { value: "popular", label: "Most Popular" },
    { value: "mostComments", label: "Most Comments" },
    { value: "mostRecent", label: "Latest" },
  ];

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const handleClose = () => {
    if (!selectOpenRef.current) {
      setAnchorEl(null);
    }
  };

  const handleApply = () => {
    onApply(selected);
    handleClose();
  };

  const handleClear = () => {
    setSelected(preselectedSort);
  };

  const handleChange = (event: any) => {
    setSelected(event.target.value);
  };

  const open = Boolean(anchorEl);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box>
      <IconButton onClick={handleClick} size="small">
        <SortSharpIcon color="secondary" />
      </IconButton>

      <Popper open={open} anchorEl={anchorEl} placement="bottom-start">
        <ClickAwayListener onClickAway={handleClose}>
          <Paper
            sx={{
              p: 2,
              bgcolor: "background.paper",
              boxShadow: 3,
              width: 250,
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <Typography variant="subtitle1" mb={2}>
              Sort Options
            </Typography>

            <FormControl
              fullWidth
              margin="normal"
              color="secondary"
              size="small"
            >
              <InputLabel id="sort-label" color="secondary">
                Sort Options
              </InputLabel>
              <Select
                value={selected}
                onChange={handleChange}
                onOpen={() => (selectOpenRef.current = true)}
                onClose={() => (selectOpenRef.current = false)}
                color="secondary"
                labelId="sort-label"
                label="Sort Options"
              >
                {options.map((option) => (
                  <MenuItem
                    key={option.value}
                    value={option.value}
                    sx={
                      {
                        //  fontSize: isMobile ? 12 : "auto",
                      }
                    }
                  >
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box
              my={2}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Button variant="outlined" onClick={handleClear} color="error">
                Clear
              </Button>
              <Button
                variant="contained"
                onClick={handleApply}
                disabled={!selected}
                color="secondary"
              >
                Apply
              </Button>
            </Box>
          </Paper>
        </ClickAwayListener>
      </Popper>
    </Box>
  );
};
