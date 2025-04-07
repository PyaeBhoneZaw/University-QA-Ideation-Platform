import { Box, Divider, Typography, useTheme } from "@mui/material";

export const ProfileField = ({
  label,
  value,
  isMobile,
}: {
  label: string;
  value: string;
  isMobile: boolean;
}) => {
  const theme = useTheme();
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: isMobile ? "flex-start" : "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          p: 2,
          gap: isMobile ? 1 : 0,
        }}
      >
        <Typography
          variant="body1"
          color="text.primary"
          fontWeight="bold"
          sx={{ minWidth: "120px" }}
        >
          {label}
        </Typography>
        <Typography
          variant="body1"
          color={theme.palette.grey[600]}
          sx={{
            width: isMobile ? "100%" : "auto",
            textAlign: isMobile ? "left" : "right",
            wordBreak: "break-word",
          }}
        >
          {value}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: "#eee" }} />
    </>
  );
};
