import React, { useState } from "react";
import {
  CardContent,
  Typography,
  Box,
  IconButton,
  Divider,
  useTheme,
  Menu,
  MenuItem,
  Skeleton,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownAltOutlinedIcon from "@mui/icons-material/ThumbDownAltOutlined";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import {
  IdeaCustomCard,
  VoteIconBox,
  CategoryChip,
} from "../../styles/customStyles";
import { DisplayIdea } from "../../types/idea";
import timeAgo from "../../utils/helperFunctions";
import {
  ChatBubbleOutlineRounded,
  ChatBubbleOutlineSharp,
  ChatBubbleOutlineTwoTone,
} from "@mui/icons-material";

interface IdeaCardProps {
  idea: DisplayIdea;
  currentUserId: number;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, currentUserId }) => {
  const theme = useTheme();

  const time = idea.createdTime ? timeAgo(idea.createdTime) : "";

  // Set default values for UI check
  idea.upvoted = idea.upvoted || false;
  idea.downvoted = idea.downvoted || false;
  idea.comments = idea.comments || 0;
  idea.views = idea.views || 0;
  idea.upvote = idea.upvote || 0;
  idea.downvote = idea.downvote || 0;

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const moreIconOpen = Boolean(anchorEl);

  const handleMoreIconClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMoreIconClose = () => {
    setAnchorEl(null);
  };

  return (
    <IdeaCustomCard>
      {/* Header: User info and more icon */}
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box display="flex" alignItems="center">
          <AccountCircleIcon sx={{ width: 50, height: 50, mr: 1 }} />
          <Box>
            <Typography variant="subtitle2" color={theme.palette.text.primary}>
              {idea.isAnonymous ? "Anonymous" : `${idea.author.fullname}`}
            </Typography>

            <Typography variant="caption" color={theme.palette.primary.dark}>
              {time}
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={handleMoreIconClick}>
          <MoreVertIcon />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={moreIconOpen}
          onClose={handleMoreIconClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <MenuItem onClick={handleMoreIconClose}>Report</MenuItem>
          {currentUserId === idea.authorId && (
            <MenuItem onClick={handleMoreIconClose}>Remove</MenuItem>
          )}
        </Menu>
      </Box>

      {/* Content: Title, categories, description */}
      <CardContent sx={{ padding: 0, paddingTop: 1 }}>
        {/* Title */}
        <Typography
          variant="h6"
          sx={{ marginY: 2, fontWeight: "bold" }}
          color={theme.palette.text.primary}
        >
          {idea.title}
        </Typography>

        {/* Category tags */}
        <Box sx={{ display: "flex", flexWrap: "wrap" }}>
          {idea.categories && idea.categories.length > 0 ? (
            idea.categories.map((item, index) => (
              <CategoryChip key={index}>
                <Typography
                  variant="caption"
                  color={theme.palette.text.secondary}
                >
                  {item.category.name}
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
        <Typography
          variant="body2"
          sx={{ marginY: 2 }}
          color={theme.palette.text.primary}
        >
          {idea.description}
        </Typography>

        <Divider orientation="horizontal" flexItem />

        {/* Upvote, Downvote, Comments, and Views section */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          mt={2}
        >
          {/* Left side: icons + numbers */}
          <Box display="flex" alignItems="center" gap={3}>
            {/* Upvote */}
            <VoteIconBox onClick={() => console.log(`Upvote ${idea.id}`)}>
              {idea.upvoted ? (
                <ThumbUpIcon
                  fontSize="small"
                  color="info"
                  sx={{
                    marginRight: 1,
                  }}
                />
              ) : (
                <ThumbUpAltOutlinedIcon
                  fontSize="small"
                  color="info"
                  sx={{ marginRight: 1 }}
                />
              )}
              <Typography variant="caption" color={theme.palette.text.primary}>
                {idea.upvote}
              </Typography>
            </VoteIconBox>

            {/* Downvote */}
            <VoteIconBox onClick={() => console.log(`Downvote ${idea.id}`)}>
              {idea.downvoted ? (
                <ThumbDownIcon
                  fontSize="small"
                  sx={{ marginRight: 1 }}
                  color="error"
                />
              ) : (
                <ThumbDownAltOutlinedIcon
                  fontSize="small"
                  sx={{ marginRight: 1 }}
                  color="error"
                />
              )}
              <Typography variant="caption" color="text.primary">
                {idea.downvote}
              </Typography>
            </VoteIconBox>

            {/* Comments */}
            <VoteIconBox>
              <ChatBubbleOutlineSharp
                fontSize="small"
                sx={{ marginRight: 1 }}
              />
              <Typography variant="caption" color="text.primary">
                {idea.comments}
              </Typography>
            </VoteIconBox>
          </Box>
          {/* Right side: Views */}
          <Box display="flex" alignItems="center">
            <VisibilityOutlinedIcon
              fontSize="small"
              sx={{ marginRight: 1, color: theme.palette.secondary.light }}
            />
            <Typography variant="caption" color="text.primary">
              {idea.views}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </IdeaCustomCard>
  );
};

export default IdeaCard;
