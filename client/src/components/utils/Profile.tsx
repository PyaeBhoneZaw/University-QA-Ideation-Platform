import {
  Avatar,
  Box,
  Container,
  Paper,
  Typography,
  ThemeProvider,
  useMediaQuery,
  Divider,
  Button,
} from "@mui/material";
import theme from "../../theme/theme";
import { useAuthStore } from "../../stores/useAuthStore";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { DashboardPaperCard } from "../../styles/customStyles";

const ProfileField = ({
  label,
  value,
  isMobile,
}: {
  label: string;
  value: string;
  isMobile: boolean;
}) => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
        }}
      >
        <Typography
          variant="body2"
          color="text.primary"
          sx={{ fontSize: "0.875rem", flex: 1, minWidth: "120px" }}
        >
          {label}
        </Typography>
        <Typography
          variant="body1"
          color="text.primary"
          sx={{ flex: 2, textAlign: "right", paddingRight: 2 }}
        >
          {value}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: "#eee" }} />
    </>
  );
};

export default function UserProfile() {
  const user = useAuthStore((state) => state.user);
  const { idealist } = useIdeaStore();
  const userIdeaCount = idealist.filter(
    (idea) => idea.authorId === user.id
  ).length;

  const goBack = () => {
    window.history.back();
  };

  let notAdmin = user?.role != "ADMIN";
  let notManager = user?.role != "QA_MANAGER";

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <DashboardPaperCard sx={{ p: 5 }}>
          <Box sx={{ mb: 5, display: "flex", alignItems: "center" }}>
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: "#4a4a5a",
                mr: 2.5,
              }}
            />
            <Box>
              <Typography
                variant="h6"
                component="h1"
                fontWeight="500"
                color="secondary"
              >
                {user.fullname}
              </Typography>
              <Typography
                variant="body2"
                color="primary.dark"
                component="h1"
                fontWeight="500"
              >
                {user.role}
              </Typography>
            </Box>
          </Box>

          <Box>
            <ProfileField label="Name" value={user.fullname} />
            <ProfileField label="Email" value={user.email} />
            {user.departmentId !== null && notAdmin && notManager && (
              <ProfileField label="Department" value={`${user.departmentId}`} />
            )}{" "}
            <ProfileField label="Phone No" value={user.phone} />
            {user.role === "STAFF" && (
              <ProfileField
                label="Total Submitted Ideas"
                value={`${userIdeaCount}`}
              />
            )}
            <ProfileField label="Last Login" value="sample date" />
          </Box>

          <Box display="flex" justifyContent="center" mt={2}>
            <Button color="secondary" variant="contained" onClick={goBack}>
              BACK
            </Button>
          </Box>
        </DashboardPaperCard>
      </Container>
    </ThemeProvider>
  );
}
