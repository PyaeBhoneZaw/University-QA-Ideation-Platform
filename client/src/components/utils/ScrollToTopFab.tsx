import { KeyboardArrowUp } from "@mui/icons-material";
import { Box, Fab, useScrollTrigger } from "@mui/material";
import { useCallback } from "react";

function ScrollToTopFab() {
  const trigger = useScrollTrigger({
    threshold: 80,
  });
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  console.log(trigger);
  return (
    <Box
      aria-description="Scroll to top button"
      style={{ position: "fixed", bottom: 32, right: 32, zIndex: 1 }}
    >
      <Fab
        onClick={scrollToTop}
        color="warning"
        size="small"
        aria-label="Scroll back to top"
      >
        <KeyboardArrowUp fontSize="medium" />
      </Fab>
    </Box>
  );
}
export default ScrollToTopFab;
