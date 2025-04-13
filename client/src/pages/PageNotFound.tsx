import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  useTheme,
  Grid,
  Divider,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import SvgIcon from "@mui/material/SvgIcon";

// Custom 404 SVG component
const NotFoundSvg: React.FC = () => {
  const universityPrimary = "secondary.main";
  const universitySecondary = "error.main";

  return (
    <Box
      sx={{
        width: "100%",
        height: "200px",
        position: "relative",
        overflow: "hidden",
        mb: 3,
      }}
    >
      <SvgIcon
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          fontSize: "200px",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
        viewBox="0 0 400 200"
      >
        {/* Number 4 */}
        <g>
          <path
            d="M70,30 v80 h40 v-40 h40 v-40 h-40 v-30 h-40 v30 h-40 v40 h40"
            fill="none"
            stroke={universityPrimary}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              animation: "dash 3s ease-in-out infinite",
            }}
          />
        </g>

        {/* Number 0 - animated circle */}
        <circle
          cx="200"
          cy="70"
          r="45"
          fill="none"
          stroke={universityPrimary}
          strokeWidth="8"
          style={{
            animation: "pulse 2s ease-in-out infinite",
          }}
        />

        {/* Number 4 */}
        <g>
          <path
            d="M330,30 v80 h40 v-40 h40 v-40 h-40 v-30 h-40 v30 h-40 v40 h40"
            fill="none"
            stroke={universityPrimary}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              animation: "dash 3s ease-in-out infinite",
            }}
          />
        </g>

        {/* Question mark symbols */}
        <text
          x="120"
          y="180"
          fontFamily="Arial"
          fontSize="30"
          fontWeight="bold"
          fill={universitySecondary}
        >
          ?
        </text>
        <text
          x="200"
          y="180"
          fontFamily="Arial"
          fontSize="30"
          fontWeight="bold"
          fill={universitySecondary}
        >
          ?
        </text>
        <text
          x="280"
          y="180"
          fontFamily="Arial"
          fontSize="30"
          fontWeight="bold"
          fill={universitySecondary}
        >
          ?
        </text>

        {/* Animated style */}
        <style>
          {`
            @keyframes dash {
              0% {
                stroke-dasharray: 500;
                stroke-dashoffset: 500;
              }
              50% {
                stroke-dasharray: 500;
                stroke-dashoffset: 0;
              }
              100% {
                stroke-dasharray: 500;
                stroke-dashoffset: 0;
              }
            }
            @keyframes pulse {
              0% {
                transform: scale(1);
                opacity: 1;
              }
              50% {
                transform: scale(1.1);
                opacity: 0.8;
              }
              100% {
                transform: scale(1);
                opacity: 1;
              }
            }
          `}
        </style>
      </SvgIcon>
    </Box>
  );
};

const PageNotFound: React.FC = () => {
  const theme = useTheme();

  const universityPrimary = "#003366";
  const universitySecondary = "#CC0000";

  return (
    <Container
      maxWidth="md"
      sx={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Grid container direction="column" alignItems="center" spacing={2}>
            <Grid item>
              <NotFoundSvg />
            </Grid>
            <Grid item>
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontWeight: 700,
                  textAlign: "center",
                  bgcolor: "error.main",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 3,
                }}
              >
                404
              </Typography>

              <Typography
                variant="h3"
                component="h1"
                sx={{
                  fontWeight: 700,
                  textAlign: "center",
                  background: `linear-gradient(135deg, ${universityPrimary} 0%, ${universitySecondary} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 1,
                }}
              >
                Oops! Not Found
              </Typography>
            </Grid>
            <Grid item sx={{ width: "80%", textAlign: "center", mb: 3 }}>
              <Typography variant="body1" color="secondary.light">
                Looks like the page you're searching for has gone on an
                unexpected error!
              </Typography>
            </Grid>
            <Grid item>
              <Button
                variant="contained"
                component={RouterLink}
                to="/"
                startIcon={<HomeIcon />}
                size="large"
                sx={{
                  color: "#fff",
                  bgcolor: "secondary.main",
                  "&:hover": {
                    bgcolor: "secondary.dark",
                  },
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: 3,
                  minWidth: 200,
                  fontWeight: 500,
                  textTransform: "none",
                }}
              >
                Go to Main
              </Button>
            </Grid>
            <Grid item sx={{ width: "100%", mt: 2 }}>
              <Divider>
                <Typography
                  variant="overline"
                  sx={{
                    color: theme.palette.primary.dark,
                    fontSize: "0.75rem",
                    letterSpacing: 1,
                  }}
                >
                  QA Idea Submissions
                </Typography>
              </Divider>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default PageNotFound;
