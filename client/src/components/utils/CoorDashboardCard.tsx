import React from "react";
import {
  Box,
  Card,
  CardContent,
  Skeleton,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { SvgIconComponent } from "@mui/icons-material";
import theme from "../../theme/theme";

interface CoorDashboardCardProps {
  icon: SvgIconComponent;
  value: string | number;
  label: string;
  color: string;
  isTermCard: boolean;
  loading: boolean;
}

const CoorDashboardCard: React.FC<CoorDashboardCardProps> = ({
  icon: Icon,
  value,
  label,
  color,
  isTermCard,
  loading,
}) => {
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  if (loading) {
    return (
      <Skeleton  sx={{
        borderRadius: 4,
        height: { xs:"150px", sm: "400px", md: "400px" }, // Optimal mobile height
        width: "100%",
        boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.08)",
      }} />
    );
  }

  return (
    <Card
      sx={{
        borderRadius: 3,
        height: "100%",
        minHeight: "150px",
        width: "100%", // Full width for mobile
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
        position: "relative",
        overflow: "visible",
        boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.08)",
      }}
    >
      {/* Icon */}
      <Box
        sx={{
          position: "absolute",
          top: "-10px",
          right: "20px",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Icon sx={{ fontSize: 20, color: "#fff" }} />
      </Box>

      {/* Content */}
      <CardContent
        sx={{
          pt: 4,
          pb: 3,
          textAlign: "center",
          width: "100%",
        }}
      >
        <Typography
          variant="subtitle1"
          component="div"
          sx={{
            fontWeight: 500,
            color: theme.palette.text.primary,
            mb: 3,
          }}
        >
          {label}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            mt: 2,
          }}
        >
          <Typography
            variant={isTermCard ? "h5" : "h4"}
            sx={{
              fontWeight: 700,
              color: theme.palette.text.primary,
              lineHeight: 1.2,
              fontSize: isTermCard ? "1.3rem" : { xs: "1.5rem", md: "2rem" },
            }}
          >
            {value}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CoorDashboardCard;