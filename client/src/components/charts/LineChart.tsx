import * as React from "react";
import { LineChart as MuiLineChart } from "@mui/x-charts/LineChart";
import {
  useMediaQuery,
  Box,
  Typography,
  Stack,
  useTheme,
  Card,
  CardContent,
  Button,
  Tooltip
} from "@mui/material";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

interface LineChartProps {
  terms: Array<{ label: string; value: string }>;
  getDatasetForTerm: (term: string) => Array<{ [key: string]: string | number }>;
  series: Array<{
    dataKey: string;
    label: string;
    color?: string;
  }>;
  xAxis: {
    dataKey: string;
    label?: string;
  };
  yAxis?: {
    label?: string;
  };
  title: string;
  height?: number;
  width?: number;
  colors?: string[];
  onTermChange?: (term: string) => void; 
}

export default function LineChart({
  terms,
  getDatasetForTerm,
  series,
  xAxis,
  yAxis,
  title,
  height = 300,
  width,
  colors= [],
  onTermChange
}: LineChartProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [currentTerm, setCurrentTerm] = React.useState(terms[0]?.value);

  const defaultColors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.info.main,
    theme.palette.success.main,
  ];

  const chartColors = colors.length > 0 ? colors : defaultColors;
  const dataset = getDatasetForTerm(currentTerm);

  const handlePreviousTerm = () => {
    const currentIndex = terms.findIndex((term) => term.value === currentTerm);
    if (currentIndex > 0) {
      const newTerm = terms[currentIndex - 1].value;
      setCurrentTerm(newTerm);
      onTermChange?.(newTerm); 
    }
  };
  
  const handleNextTerm = () => {
    const currentIndex = terms.findIndex((term) => term.value === currentTerm);
    if (currentIndex < terms.length - 1) {
      const newTerm = terms[currentIndex + 1].value;
      setCurrentTerm(newTerm);
      onTermChange?.(newTerm);
    }
  };
  return (
    <Card>
      <CardContent>


        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          gap={2}
          mb={2}
        >
          {/* Title */}
          <Typography
            variant="h6"
            fontWeight="bold"
            textAlign="center"
            gutterBottom
            color="secondary.main"
          >
            {title}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* Term Navigation */}
            <Tooltip title="Previous Term">
              <Button
                onClick={handlePreviousTerm}
                disabled={terms[0]?.value === currentTerm}
                size="small"
                sx={{
                  minWidth: 32,
                  width: 32,
                  height: 32,
                  borderRadius: '50%', 
                  padding: 0,
                  backgroundColor: theme.palette.secondary.main,
                  '&:hover': {
                    backgroundColor: theme.palette.action.hover,
                    '& .MuiSvgIcon-root': {
                      color: theme.palette.text.primary,
                    }
                  },
                  '&:active': {
                    backgroundColor: theme.palette.action.selected,
                    transform: 'scale(0.95)',
                  },
                  '&:disabled': {
                    opacity: 0.5,
                    cursor: 'not-allowed',
                    backgroundColor: theme.palette.secondary.light,
                  },
                  transition: theme.transitions.create(
                    ['background-color', 'transform'],
                    {
                      duration: theme.transitions.duration.short,
                    }
                  ),
                }}
              >
                <ChevronLeftIcon
                  sx={{
                    color: theme.palette.text.secondary,
                    fontSize: '1.25rem', 
                    transition: theme.transitions.create('color', {
                      duration: theme.transitions.duration.short,
                    }),
                  }}
                />
              </Button>
            </Tooltip>

            <Typography variant="body1" fontWeight="bold">
              {terms.find((term) => term.value === currentTerm)?.label}
            </Typography>

            <Tooltip title="Next Term">
              <Button
                onClick={handleNextTerm}
                disabled={terms[terms.length - 1]?.value === currentTerm}
                size="small"
                sx={{
                  minWidth: 32,
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  padding: 0,
                  backgroundColor: theme.palette.secondary.main,
                  '&:hover': {
                    backgroundColor: theme.palette.secondary.light, 
                  },
                  '&:active': {
                    backgroundColor: theme.palette.action.selected, 
                    transform: 'scale(0.95)',
                  },
                  '&:disabled': {
                    opacity: 0.5,
                    cursor: 'not-allowed',
                  },
                  transition: theme.transitions.create(['background-color', 'transform'], {
                    duration: theme.transitions.duration.short,
                  }),
                }}
              >
                <ChevronRightIcon
                  sx={{
                    color: theme.palette.text.secondary,
                    '&:hover': {
                      color: theme.palette.text.primary,
                    },
                  }}
                />
              </Button>
            </Tooltip>
          </Box>
        </Box>

        {/* Chart Container */}
        <Box width="100%">
          <MuiLineChart
            dataset={dataset}
            height={height}
            width={width}
            margin={{
              left: isMobile ? 40 : 60,
              right: 20,
              top: 20,
              bottom: isMobile ? 100 : 80
            }}
            series={series.map((s, index) => ({
              dataKey: s.dataKey,
              label: s.label,
              color: s.color || chartColors[index % chartColors.length],
              showMark: true,
            }))}
            xAxis={[{
              dataKey: xAxis.dataKey,
              scaleType: 'point',
              label: xAxis.label,
            }]}
            yAxis={[{
              label: yAxis?.label,
            }]}
            margin={{
              left: isMobile ? 30 : 50,
              right: 20,
              top: 20,
              bottom: 80
            }}
            colors={chartColors}
            slotProps={{
              legend: {
                hidden: true,
              },
              popper: {
                sx: {
                  "& .MuiChartsTooltip-paper": {
                    "& .MuiChartsTooltip-labelCell": {
                      color: theme.palette.text.primary,
                    },
                  },
                  '& .MuiChartsAxis-tickLabel': {
                    fontSize: isMobile ? 10 : 12,
                  },
                },
              },
              tooltip: {
                style: {
                  backgroundColor: theme.palette.background.paper,
                  color: theme.palette.text.primary,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: theme.shape.borderRadius,
                },
              },
            }}
            sx={{
              '& .MuiChartsAxis-line': {
                stroke: theme.palette.divider,
              },
              '& .MuiChartsAxis-tick': {
                stroke: theme.palette.divider,
              },
            }}
          />

          <Box
            display="flex"
            justifyContent="flex-start"
            flexWrap="wrap"
            gap={2}
            mt={1}
            ml={isMobile ? 2 : 4}
          >
            {series.map((item, index) => (
              <Stack
                key={item.dataKey}
                direction="row"
                alignItems="center"
              >
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    backgroundColor: item.color || chartColors[index % chartColors.length],
                    borderRadius: '50%',
                    mr: 1,
                  }}
                />
                <Typography variant="body2">
                  {item.label}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
} 