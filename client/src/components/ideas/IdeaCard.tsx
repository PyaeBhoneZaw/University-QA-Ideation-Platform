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
  useMediaQuery,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownAltOutlinedIcon from "@mui/icons-material/ThumbDownAltOutlined";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import {
  IdeaCustomCard,
  VoteIconBox,
  CategoryChip,
} from "../../styles/customStyles";
import { DisplayIdea } from "../../types/idea";
import timeAgo from "../../utils/helperFunctions";
import { ChatBubbleOutlineSharp } from "@mui/icons-material";
import IdeaSubmissionDialog from "./IdeaSubmissionDialog";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { useNavigate } from "react-router-dom";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { useAuthStore } from "../../stores/useAuthStore";

interface IdeaCardProps {
  idea: DisplayIdea;
  currentUserId: number | undefined;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, currentUserId }) => {
  const theme = useTheme();
  const time = idea.createdTime ? timeAgo(idea.createdTime) : "";

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const moreIconOpen = Boolean(anchorEl);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { setIdea } = useIdeaStore();
  const [showDialog, setShowDialog] = React.useState(false);
  const [showAll, setShowAll] = React.useState(false);

  //ReadOnly
  const { user } = useAuthStore();
  const restrictedRoles = ["QA_MANAGER", "QA_COOR", "ADMIN"];
  const isReadOnly = user && restrictedRoles.includes(user.role);

  const showDialogEdit = (selectedIdea: any) => {
    setIdea({
      id: selectedIdea.id,
      title: selectedIdea.title,
      description: selectedIdea.description,
      categoryIds: selectedIdea.categories.map((cat) => {
        return cat.categoryId;
      }),
      attachedFile: selectedIdea.attachedFile,
      termsChecked: true,
      isAnonymous: selectedIdea.isAnonymous,
      isEditing: true,
    });
    setShowDialog(true);
    console.log(selectedIdea);
  };

  const navigate = useNavigate();

  const { upVoteIdeaInList, downVoteIdeaInList, voteLoading } = useIdeas();
  const { idealist } = useIdeaStore();
  const [index, setIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (idea && idea.id) {
      const updatedIndex = idealist.findIndex((i) => i.id === idea.id);
      setIndex(updatedIndex);
    }
  }, [idealist]);

  const votesLoading = Boolean(voteLoading[idea.id]);

  return (
    <React.Fragment>
      <IdeaCustomCard>
        {/* Header: User info and more icon */}
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center">
            <AccountCircleIcon sx={{ width: 50, height: 50, mr: 1 }} />
            <Box>
              <Typography
                variant="subtitle2"
                color={theme.palette.text.primary}
              >
                {index != null && idealist[index].isAnonymous
                  ? "Anonymous"
                  : `${index != null && idealist[index].author.fullname}`}
              </Typography>

              <Typography variant="caption" color={theme.palette.primary.dark}>
                {time}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={(event) => setAnchorEl(event.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={moreIconOpen}
            onClose={() => setAnchorEl(null)}
            slotProps={{
              paper: {
                sx: {
                  width: 100,
                },
              },
            }}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            {index !== null && currentUserId !== idealist[index]?.authorId && (
              <MenuItem onClick={() => setAnchorEl(null)}>Report</MenuItem>
            )}
            {index !== null && currentUserId === idealist[index]?.authorId && (
              <MenuItem onClick={() => showDialogEdit(idea)}>Edit</MenuItem>
            )}
          </Menu>
        </Box>

        {/* Content: Title, categories, description */}
        <CardContent sx={{ padding: 0, paddingTop: 1 }}>
          {/* Title */}
          <Typography
            variant="h6"
            sx={{ marginY: 1, fontWeight: "bold" }}
            color={theme.palette.text.primary}
            component="div"
            onClick={() => {
              navigate(`/ideas/${idea?.id}`);
            }}
          >
            {index != null && idealist[index].title}
          </Typography>

          {/* Category tags */}
          <Box sx={{ display: "flex", flexWrap: "wrap" }}>
            {index != null &&
            idealist[index].categories &&
            index != null &&
            idealist[index].categories.length > 0 ? (
              <>
                {index != null &&
                  idealist[index].categories
                    .slice(
                      0,
                      showAll
                        ? index != null
                          ? idealist[index].categories.length
                          : 0
                        : 3
                    )
                    .map((item, index) => (
                      <CategoryChip key={index}>
                        <Typography
                          variant="caption"
                          color={theme.palette.text.secondary}
                          sx={{ cursor: "pointer" }}
                        >
                          {item.category.name}
                        </Typography>
                      </CategoryChip>
                    ))}

                {index != null &&
                  idealist[index].categories.length > 3 &&
                  !showAll && (
                    <CategoryChip
                      onClick={() => setShowAll(true)}
                      sx={{ cursor: "pointer" }}
                    >
                      <Typography
                        variant="caption"
                        color={theme.palette.text.secondary}
                      >
                        ...
                      </Typography>
                    </CategoryChip>
                  )}
              </>
            ) : (
              <CategoryChip>
                <Typography
                  variant="caption"
                  color={theme.palette.text.secondary}
                >
                  General
                </Typography>
              </CategoryChip>
            )}
          </Box>

          {/* Description */}
          <Typography
            variant="body2"
            sx={{ marginY: 2, cursor: "pointer" }}
            color={theme.palette.text.primary}
            component="div"
            onClick={() => {
              navigate(`/ideas/${idea?.id}`);
            }}
          >
            {index != null &&
              idealist[index].description
                .split(" ")
                .slice(0, isMobile ? 10 : 25)
                .join(" ")}
            {index != null &&
              idealist[index].description.split(" ").length >
                (isMobile ? 10 : 25) && (
                <span
                  style={{
                    fontStyle: "italic",
                    color: theme.palette.info.main,
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    navigate(`/ideas/${idea?.id}`);
                  }}
                >
                  {" "}
                  ... Read More
                </span>
              )}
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
            <Box display="flex" alignItems="center" gap={0}>
              {/* Upvote */}
              <VoteIconBox
                disabled={votesLoading || isReadOnly}
                onClick={() =>
                  !isReadOnly &&
                  index !== null &&
                  upVoteIdeaInList(idealist[index].id)
                }
              >
                {index != null &&
                idealist[index].userVote !== null &&
                idealist[index].userVote?.type === "UP" ? (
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
                <Typography
                  variant="caption"
                  color={theme.palette.text.primary}
                >
                  {index != null && idealist[index].upCount}
                </Typography>
              </VoteIconBox>

              {/* Downvote */}
              <VoteIconBox
                disabled={votesLoading || isReadOnly}
                onClick={() =>
                  !isReadOnly &&
                  index !== null &&
                  downVoteIdeaInList(idealist[index].id)
                }
              >
                {index != null &&
                idealist[index].userVote !== null &&
                idealist[index].userVote?.type === "DOWN" ? (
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
                  {index != null && idealist[index].downCount}
                </Typography>
              </VoteIconBox>

              {/* Comments */}
              <VoteIconBox onClick={() => navigate(`/ideas/${idea?.id}`)}>
                <ChatBubbleOutlineSharp
                  fontSize="small"
                  sx={{ marginRight: 1 }}
                  color="secondary"
                />
                <Typography variant="caption" color="text.primary">
                  {index != null && idealist[index].commentCount}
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
                {index != null && idealist[index].views}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </IdeaCustomCard>

      <IdeaSubmissionDialog
        editIdea={idea}
        showDialog={showDialog}
        setShowDialog={setShowDialog}
      />
    </React.Fragment>
  );
};

export default IdeaCard;
