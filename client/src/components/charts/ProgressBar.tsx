import React, { useEffect, useState } from "react";
import { Box, Typography, LinearProgress, Grid, useTheme } from "@mui/material";
import { DashboardPaperCard } from "../../styles/customStyles";
import { DisplayIdea } from "../../types/idea";

interface ProgressBarProps {
  data?: DisplayIdea[];
  loading?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  data = [],
  loading = false,
}) => {
  const theme = useTheme();
  const [maxViews, setMaxViews] = useState<number>(0);

  useEffect(() => {
    if (data.length > 0) {
      // Find the highest view count for calculating percentages
      const highestViewCount = Math.max(...data.map((idea) => idea.views));
      setMaxViews(highestViewCount);
    }
  }, [data]);

  // percentage of max views
  const calculatePercentage = (views: number): number => {
    if (maxViews === 0) return 0;
    return (views / maxViews) * 100;
  };

  return (
    <DashboardPaperCard sx={{ p: 2, mb: 2 }}>
      <Typography
        variant="h6"
        component="h2"
        fontWeight={"bold"}
        color="secondary"
        textAlign="center"
      >
        Top 5 Most Viewed Pages
      </Typography>

      {loading ? (
        <Box sx={{ width: "100%", mt: 4, mb: 2 }}>
          <LinearProgress />
        </Box>
      ) : data.length === 0 ? (
        <Typography
          variant="body2"
          color="secondary.light"
          sx={{ mt: 2, textAlign: "center" }}
        >
          No ideas to display
        </Typography>
      ) : (
        <Box sx={{ mt: 3 }}>
          {data.map((idea, index) => {
            const percentage = calculatePercentage(idea.views);

            return (
              <Box key={idea.id} sx={{ mb: 2.5 }}>
                <Grid
                  container
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 0.5 }}
                >
                  <Grid item xs>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 500 }}
                      noWrap
                      title={idea?.title}
                    >
                      {idea?.title}
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography
                      variant="body2"
                      color="secondary.light"
                      sx={{ fontWeight: 500, whiteSpace: "nowrap" }}
                    >
                      {idea?.views} views
                    </Typography>
                  </Grid>
                </Grid>
                <LinearProgress
                  variant="determinate"
                  value={percentage}
                  sx={{
                    height: 15,
                    borderRadius: 1,
                    backgroundColor: theme.palette.grey[200],
                    "& .MuiLinearProgress-bar": {
                      backgroundColor: "success.main",
                    },
                  }}
                />
              </Box>
            );
          })}
        </Box>
      )}
    </DashboardPaperCard>
  );
};

export default ProgressBar;
