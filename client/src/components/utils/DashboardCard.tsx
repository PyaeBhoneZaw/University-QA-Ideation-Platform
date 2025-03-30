import React from "react";
import {
  Box,
  Card,
  CardContent,
  Skeleton,
  Typography,
  useMediaQuery,
  alpha,
} from "@mui/material";
import { SvgIconComponent } from "@mui/icons-material";
import theme from "../../theme/theme";

interface DashboardCardProps {
  icon: SvgIconComponent;
  value: string | number;
  label: string;
  color: string;
  isTermCard: boolean;
  loading: boolean;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  icon: Icon,
  value,
  label,
  color,
  isTermCard,
  loading,
}) => {
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  if (loading) {
    return (
      <Skeleton
        variant="rounded"
        sx={{
          minWidth: { xs: "100%", sm: "220px" },
          height: "150px",
          borderRadius: 3,
        }}
      />
    );
  }

  return (
    <Card
      sx={{
        borderRadius: 3,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        position: "relative",
        overflow: "visible",
        boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.08)",
      }}
    >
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

      <CardContent sx={{ pt: 4, pb: 3 }}>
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
            alignItems: isTermCard ? "center" : "flex-start",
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

          {/* {isTermCard && (
            <Box
              sx={{
                mt: 1,
                width: "40%",
                height: "4px",
                backgroundColor: alpha(color, 0.6),
                borderRadius: "2px",
              }}
            />
          )} */}
        </Box>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;
