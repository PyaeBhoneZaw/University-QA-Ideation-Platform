import * as React from "react";
import { PieChart, pieArcLabelClasses } from "@mui/x-charts/PieChart";
import { useMediaQuery, Box, Typography, Stack } from "@mui/material";
import Grid from "@mui/material/Grid";
import { useTheme } from "@emotion/react";

interface BasicPieProps {
  data: Array<{
    id: number;
    value: number;
    label: string;
  }>;
  title: string;
}

export default function BasicPie({ data, title }: BasicPieProps) {
  const theme = useTheme();
  const isTablet = useMediaQuery(theme?.breakpoints?.down("lg"));
  const isMobile = useMediaQuery(theme?.breakpoints?.down("md"));

  console.log(data);

  // const colors = [
  //   "#E63946", // Bold Red
  //   "#F4A261", // Vivid Orange
  //   "#2A9D8F", // Strong Teal
  //   "#264653", // Deep Navy Blue
  //   "#E9C46A", // Golden Yellow
  //   "#1D3557", // Dark Royal Blue
  //   "#D62828", // Rich Crimson
  // ];

  const colors = [
    theme?.palette?.info?.main,
    theme?.palette?.success?.main,
    theme?.palette?.warning?.main,
    theme?.palette?.error?.main,
    theme?.palette?.secondary?.main,
    theme?.palette?.primary?.dark,
    theme?.palette?.info?.dark,
    theme?.palette?.error?.dark,
    theme?.palette?.warning?.dark,
    theme?.palette?.secondary?.light,
  ];

  return (
    <React.Fragment>
      <Typography
        variant="h6"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
        color="secondary.main"
        mt={3}
      >
        {title}
      </Typography>
      <Box
        display="flex"
        flexDirection={isMobile ? "column" : "row"}
        justifyContent={isMobile ? "center" : "flex-start"}
        alignItems="center"
        gap={isMobile ? 2 : 6}
        sx={{ p: 3 }}
      >
        {/* Pie Chart */}
        <Box>
          <PieChart
            height={200}
            width={200}
            margin={{ right: 0, left: 0 }}
            series={[
              {
                data: data,
                innerRadius: 40,
                arcLabel: (params) => `${params.value}%`,
                arcLabelMinAngle: 10,
                arcLabelRadius: "70%",
                paddingAngle: 1,
                cornerRadius: 5,
              },
            ]}
            slotProps={{
              legend: { hidden: true },
              popper: {
                sx: {
                  "& .MuiChartsTooltip-paper": {
                    "& .MuiChartsTooltip-labelCell": {
                      color: theme.palette.text.primary,
                    },
                  },
                },
              },
            }}
            sx={{
              [`& .${pieArcLabelClasses.root}`]: {
                fill: "white",
                fontWeight: "bold",
                fontSize: "0.75rem",
              },
            }}
            colors={colors}
          />
        </Box>

        {/* Legend */}
        <Box mt={2}>
          {data.map((item, index) => (
            <Stack key={item.id} item xs={12} direction="row" mt={1}>
              <Box
                sx={{
                  width: 16,
                  height: 16,
                  backgroundColor: colors[index % colors.length],
                  borderRadius: "50%",
                  mr: 1,
                }}
              />
              <Typography variant="body2">{item.label}</Typography>
            </Stack>
          ))}
        </Box>
      </Box>
    </React.Fragment>
  );
}
