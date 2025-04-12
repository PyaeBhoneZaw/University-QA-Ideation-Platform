import React from 'react';
import { 
  Box, 
  Typography, 
  Avatar, 
  Button, 
  Stack, 
  Divider 
} from '@mui/material';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import ChatBubbleOutlineSharp from '@mui/icons-material/ChatBubbleOutlineSharp';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { useTheme } from '@emotion/react';
import { useNavigate } from 'react-router-dom'; // Add this import

interface Author {
  fullname: string;
  email: string;
}

interface RecentIdea {
  id: number;
  title: string;
  description: string;
  createdTime: string;
  author: Author;
  categories: any[];
  _count: {
    comments: number;
    votes: number;
  };
  views?: number;
}

interface RecentIdeasProps {
  ideas?: RecentIdea[] | null;
  maxItems?: number;
  loading?: boolean;
}

const RecentIdeas: React.FC<RecentIdeasProps> = ({ 
  ideas = [], 
  maxItems = 3,
  loading = false
}) => {
  const theme = useTheme();
  const navigate = useNavigate();

  const handleViewMore = () => {
      navigate('/ideas'); 
  };

  if (loading) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography variant="h6">Recent Ideas</Typography>
        <Typography sx={{ mt: 2 }}>Loading ideas...</Typography>
      </Box>
    );
  }

  if (!ideas || ideas.length === 0) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography variant="h6">Recent Ideas</Typography>
        <Typography sx={{ mt: 2 }}>No recent ideas found</Typography>
      </Box>
    );
  }

  const displayedIdeas = Array.isArray(ideas) ? ideas.slice(0, maxItems) : [];

  return (
    <Box sx={{ p: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Recent Ideas</Typography>
      </Stack>

      <Stack spacing={2} sx={{ mt: 5, padding: 2 }}>
        {displayedIdeas.map((idea, index) => (
          <React.Fragment key={idea.id}>
            <Stack direction="row" spacing={2}>
              <Avatar alt={idea.author?.fullname || 'User'}>
                {idea.author?.fullname?.charAt(0) || 'U'}
              </Avatar>

              <Stack flexGrow={1}>
                <Stack spacing={0.5}>
                  <Typography variant="subtitle1">
                    {idea.author?.fullname || 'Anonymous'}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color={theme.palette.text.secondary.dark} 
                    sx={{ fontWeight: 'bold' }}
                  >
                    {idea.title || 'No title'}
                  </Typography>
                </Stack>

                <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                  <Stack direction="row" spacing={2}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <ThumbUpAltOutlinedIcon
                        fontSize="small"
                        color="info"
                        sx={{ marginRight: 1 }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                        {idea._count?.votes || 0}
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <ChatBubbleOutlineSharp
                        fontSize="small"
                        color="secondary"
                        sx={{ marginRight: 1 }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                        {idea._count?.comments || 0}
                      </Typography>
                    </Stack>
                  </Stack>

                  {typeof idea.views === 'number' && (
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <VisibilityOutlinedIcon
                        fontSize="small"
                        sx={{ marginRight: 1, color: 'secondary.light' }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                        {idea.views}
                      </Typography>
                    </Stack>
                  )}
                </Stack>
              </Stack>
            </Stack>

            {index !== displayedIdeas.length - 1 && (
              <Divider sx={{ my: 1 }} />
            )}
          </React.Fragment>
        ))}
      </Stack>

      <Box sx={{ mt: 2, textAlign: 'center' }}>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleViewMore} 
          sx={{
            marginTop: ".8rem",
            borderRadius: 2,
          }}
        >
          View More
        </Button>
      </Box>
    </Box>
  );
};

export default RecentIdeas;