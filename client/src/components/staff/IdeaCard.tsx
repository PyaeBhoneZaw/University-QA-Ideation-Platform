import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  Divider,
  useTheme,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownAltOutlinedIcon from "@mui/icons-material/ThumbDownAltOutlined";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { IdeaCustomCard, VoteIconBox, CategoryChip } from "../../styles/customStyles";

interface IdeaCardProps {
  idea: any;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
  const theme = useTheme();

  // Temporary data for vote counts and others since API doesn't provide them.
  const upvote = idea.upvote || 0;
  const downvote = idea.downvote || 0;
  const comments = idea.comments || 0;
  const views = idea.views || 0;
  const upvoted = idea.upvoted || false;
  const downvoted = idea.downvoted || false;

  // Helper function to calculate "time ago"
  const timeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) {
      return Math.floor(interval) + " years ago";
    }
    interval = seconds / 2592000;
    if (interval > 1) {
      return Math.floor(interval) + " months ago";
    }
    interval = seconds / 86400;
    if (interval > 1) {
      return Math.floor(interval) + " days ago";
    }
    interval = seconds / 3600;
    if (interval > 1) {
      return Math.floor(interval) + " hours ago";
    }
    interval = seconds / 60;
    if (interval > 1) {
      return Math.floor(interval) + " minutes ago";
    }
    return Math.floor(seconds) + " seconds ago";
  };

  // Usage in your IdeaCard component
  const time = idea.createdTime ? timeAgo(idea.createdTime) : "";

  return (
    <IdeaCustomCard>
      {/* Header: User info and more icon */}
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box display="flex" alignItems="center">
          <AccountCircleIcon sx={{ width: 50, height: 50, marginRight: 1 }} />
          <Box>
            <Typography variant="subtitle2" color={theme.palette.text.primary}>
              {idea.isAnonymous ? "Anonymous" : `User ${idea.authorId}`}
            </Typography>
            <Typography variant="caption" color={theme.palette.text.secondary}>
              {time}
            </Typography>
          </Box>
        </Box>
        <IconButton>
          <MoreVertIcon />
        </IconButton>
      </Box>

      {/* Content: Title, categories, description */}
      <CardContent sx={{ padding: 0, paddingTop: 1 }}>
        {/* Title */}
        <Typography variant="h6" sx={{ marginY: 2, fontWeight: "bold" }} color={theme.palette.text.primary}>
          {idea.title}
        </Typography>

        {/* Category tags */}
        <Box sx={{ display: "flex", flexWrap: "wrap" }}>
          {idea.categories && idea.categories.length > 0 ? (
            idea.categories.map((cat: string, index: number) => (
              <CategoryChip key={index}>
                <Typography
                  variant="caption"
                  color={theme.palette.text.secondary}
                >
                  {cat}
                </Typography>
              </CategoryChip>
            ))
          ) : (
            <Typography variant="caption" color={theme.palette.text.secondary}>
              No categories
            </Typography>
          )}
        </Box>

        {/* Description */}
        <Typography variant="body2" sx={{ marginY: 2 }} color={theme.palette.text.primary}>
          {idea.description}
        </Typography>

        <Divider orientation="horizontal" flexItem />

        {/* Upvote, Downvote, Comments, and Views section */}
        <Box display="flex" alignItems="center" justifyContent="space-between" mt={2}>
          {/* Left side: icons + numbers */}
          <Box display="flex" alignItems="center" gap={3}>
            {/* Upvote */}
            <VoteIconBox
              onClick={() => console.log(`Upvote ${idea.id}`)}
            >
              {upvoted ? (
                <ThumbUpIcon fontSize="small" sx={{ marginRight: 1 }} />
              ) : (
                <ThumbUpAltOutlinedIcon fontSize="small" sx={{ marginRight: 1 }} />
              )}
              <Typography variant="caption" color={theme.palette.text.primary}>{upvote}k</Typography>
            </VoteIconBox>

            {/* Downvote */}
            <VoteIconBox
              onClick={() => console.log(`Downvote ${idea.id}`)}
            >
              {downvoted ? (
                <ThumbDownIcon fontSize="small" sx={{ marginRight: 1 }} />
              ) : (
                <ThumbDownAltOutlinedIcon fontSize="small" sx={{ marginRight: 1 }} />
              )}
              <Typography variant="caption" color={theme.palette.text.primary}>{downvote}</Typography>
            </VoteIconBox>

            {/* Comments */}
            <Box display="flex" alignItems="center" gap={0.5}>
              <ChatBubbleIcon fontSize="small" sx={{ marginRight: 1 }} />
              <Typography variant="caption" color={theme.palette.text.primary}>{comments}</Typography>
            </Box>
          </Box>
          {/* Right side: Views */}
          <Box display="flex" alignItems="center">
            <VisibilityOutlinedIcon fontSize="small" sx={{ marginRight: 1 }} />
            <Typography variant="caption" color={theme.palette.text.primary}>{views}</Typography>
          </Box>
        </Box>
      </CardContent>
    </IdeaCustomCard>
  );
};

export default IdeaCard;
