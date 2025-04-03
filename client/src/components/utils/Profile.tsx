import {
  Avatar,
  Box,
  Container,
  Paper,
  Typography,
  ThemeProvider,
  useMediaQuery,
  Divider,
} from "@mui/material"
import theme from "../../theme/theme";
import { useAuthStore } from "../../stores/useAuthStore";
import { useIdeaStore } from "../../stores/useIdeaStore";

const ProfileField = ({ label, value, isMobile }: { label: string; value: string; isMobile: boolean }) => {
  return (
    <Box>
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          p: 2, 
          flexDirection: isMobile ? 'row' : 'row',
        }}
      >
        <Typography 
          variant="body2" 
          color="text.primary" 
          fontWeight={500} 
          sx={{ fontSize: "0.875rem", flex: isMobile ? 1 : '1 1 50%', minWidth: '50px' }}
        >
          {label}
        </Typography>
        <Typography 
          variant="body1" 
          color="text.primary" 
          sx={{ 
            flex: isMobile ? 2 : '1 1 50%', 
            textAlign: isMobile ? 'right' : 'left', 
            paddingRight: 2 
          }}
        >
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
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ mb: 5, display: "flex", alignItems: "center" }}>
          <Avatar sx={{ width: 88, height: 88, bgcolor: "#4a4a5a", mr: 2.5, }} />
          <Box>
            <Typography variant="h5" component="h1" fontWeight="500" sx={{ color: "#333333", mb: 1 }}>
              {user.fullname}
            </Typography>
            <Typography fontWeight="300" sx={{ color: "#333333" }}>
              {user.role}
            </Typography>
          </Box>
        </Box>

        <Paper
          elevation={0}
          sx={{
            border: "1px solid #ddd",
            borderRadius: 2,
          }}
        >
          <ProfileField label="Name" value={user.fullname} isMobile={isMobile} />
          <ProfileField label="Role" value={user.role} isMobile={isMobile} />
          {user.departmentId !== null && (
            <ProfileField label="Department" value={`${user.departmentId}`} isMobile={isMobile} />
          )}
          <ProfileField label="Email" value={user.email} isMobile={isMobile} />
          <ProfileField label="Phone No" value={user.phone} isMobile={isMobile} />
          {user.role === "STAFF" && (
            <ProfileField label="Total Number of Submitted Ideas" value={`${userIdeaCount}`} isMobile={isMobile} />
          )}
          <ProfileField label="Last login" value={new Date(Date.now()).toDateString()} isMobile={isMobile} />
        </Paper>
      </Container>
    </ThemeProvider>
  )
}