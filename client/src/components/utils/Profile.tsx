import {
  Avatar,
  Box,
  Container,
  Paper,
  Typography,
  ThemeProvider,
  Divider,
} from "@mui/material"
import theme from "../../theme/theme";
import { useAuthStore } from "../../stores/useAuthStore";
import { useIdeaStore } from "../../stores/useIdeaStore";

const ProfileField = ({ label, value }: { label: string; value: string }) => {
  return (
    <Box sx={{ mb: 0 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <Typography variant="body2" color="text.primary" sx={{ fontSize: "0.875rem", flex: 1, minWidth: '120px' }}>
          {label}
        </Typography>
        <Typography variant="body1" color="text.primary" sx={{ flex: 2, textAlign: 'right', paddingRight: 2 }}>
          {value}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: "#eee" }} />
    </Box>
  )
}

export default function UserProfile() {
  const user = useAuthStore(state => state.user)
  const { idealist } = useIdeaStore()
  const userIdeaCount = idealist.filter(idea => idea.authorId === user.id).length;

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ mb: 5, display: "flex", alignItems: "center" }}>
          <Avatar
            sx={{
              width: 88,
              height: 88,
              bgcolor: "#4a4a5a",
              mr: 2.5,
            }}
          />
          <Box>
            <Typography
              variant="h5"
              component="h1"
              fontWeight="500"
              sx={{ color: "#333333" }}
            >
              {user.fullname}
            </Typography>
          </Box>
        </Box>

        <Paper elevation={0} sx={{ p: 0 }}>
          <ProfileField label="Role" value={user.role} />
          {user.departmentId !== null && (
            <ProfileField label="Department" value={`${user.departmentId}`} />
          )}
          <ProfileField label="Email" value={user.email} />
          <ProfileField label="Phone No" value={user.phone} />
          {user.role === "STAFF" && (
            <ProfileField label="Total Submitted Ideas" value={`${userIdeaCount}`} />
          )}
        </Paper>
      </Container>
    </ThemeProvider>
  )
}