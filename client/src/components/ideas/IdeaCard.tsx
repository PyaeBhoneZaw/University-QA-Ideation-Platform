"use client";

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
  Avatar,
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
  DashboardPaperCard,
} from "../../styles/customStyles";
import { DisplayIdea } from "../../types/idea";
import timeAgo from "../../utils/helperFunctions";
import { ChatBubbleOutlineSharp, VisibilityOff } from "@mui/icons-material";
import IdeaSubmissionDialog from "./IdeaSubmissionDialog";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { useNavigate } from "react-router-dom";
import { useIdeas } from "../../hooks/ideas/useIdeas";
import { useAuthStore } from "../../stores/useAuthStore";
import ReportDialog from "../ReportDialog";
import useAcademicYears from "../../hooks/academic-years/useAcademicYears";

interface IdeaCardProps {
  idea: DisplayIdea;
  currentUserId: number | undefined;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, currentUserId }) => {
  const theme = useTheme();
  const { currentTerm, refreshAcademicYears } = useAcademicYears();
  const time = idea.createdTime ? timeAgo(idea.createdTime) : "";

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const moreIconOpen = Boolean(anchorEl);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { setIdea } = useIdeaStore();
  const [showDialog, setShowDialog] = React.useState(false);
  const [showAll, setShowAll] = React.useState(false);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);

  //ReadOnly
  const { user } = useAuthStore();
  const restrictedRoles = ["QA_MANAGER", "QA_COOR", "ADMIN"];
  const isReadOnly = user && restrictedRoles.includes(user.role);

  React.useEffect(() => {
    refreshAcademicYears();
  }, []);

  const isEngagementAllowed = new Date(currentTerm?.finalDate) > new Date();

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
  const currentIdea = idealist.find((i) => i.id === idea.id) || idea;

  const votesLoading = voteLoading[currentIdea?.id] || false;

  return (
    <React.Fragment>
      <DashboardPaperCard sx={{ mb: 4, pt: 3, px: 2, borderRadius: 4 }}>
        {/* Header: User info and more icon */}
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center">
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: theme.palette.grey[400],
                color: "#fff",
                mr: 2,
              }}
            >
              {idea?.isAnonymous ? (
                <VisibilityOff />
              ) : (
                idea?.author?.fullname.slice(0, 1)
              )}
            </Avatar>
            <Box>
              <Typography
                variant="subtitle2"
                color={theme.palette.text.primary}
              >
                {currentIdea?.isAnonymous
                  ? "Anonymous"
                  : `${currentIdea?.author.fullname}`}
              </Typography>

              <Typography variant="caption" color={theme.palette.primary.dark}>
                {time}
              </Typography>
            </Box>
          </Box>
          {user?.role === "STAFF" && (
            <IconButton onClick={(event) => setAnchorEl(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
          )}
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
            {currentUserId !== currentIdea?.authorId && (
              <MenuItem
                onClick={() => {
                  setReportDialogOpen(true);
                  setAnchorEl(null);
                }}
              >
                Report
              </MenuItem>
            )}
            {currentUserId === currentIdea?.authorId && (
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
            {currentIdea?.title}
          </Typography>

          {/* Category tags */}
          <Box sx={{ display: "flex", flexWrap: "wrap" }}>
            {currentIdea?.categories && currentIdea?.categories.length > 0 ? (
              <>
                {currentIdea?.categories
                  .slice(0, showAll ? currentIdea?.categories.length : 3)
                  .map((item, index) => (
                    <CategoryChip key={index}>
                      <Typography
                        variant="caption"
                        //color={theme.palette.text.secondary}
                        sx={{ cursor: "pointer" }}
                      >
                        {item.category.name}
                      </Typography>
                    </CategoryChip>
                  ))}

                {currentIdea?.categories.length > 3 && !showAll && (
                  <CategoryChip
                    onClick={() => setShowAll(true)}
                    sx={{ cursor: "pointer" }}
                  >
                    <Typography variant="caption">...</Typography>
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
            {currentIdea?.description
              .split(" ")
              .slice(0, isMobile ? 10 : 25)
              .join(" ")}
            {currentIdea?.description.split(" ").length >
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
                sx={{
                  cursor:
                    votesLoading || isReadOnly || !isEngagementAllowed
                      ? "not-allowed"
                      : "pointer",
                }}
                disabled={votesLoading || isReadOnly || !isEngagementAllowed}
                onClick={() =>
                  !isReadOnly &&
                  (!votesLoading || !isEngagementAllowed) &&
                  upVoteIdeaInList(currentIdea?.id)
                }
              >
                {currentIdea?.userVote !== null &&
                currentIdea?.userVote?.type === "UP" ? (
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
                  {currentIdea?.upCount}
                </Typography>
              </VoteIconBox>

              {/* Downvote */}
              <VoteIconBox
                sx={{
                  cursor:
                    votesLoading || isReadOnly || !isEngagementAllowed
                      ? "not-allowed"
                      : "pointer",
                }}
                disabled={votesLoading || isReadOnly || !isEngagementAllowed}
                onClick={() =>
                  !isReadOnly &&
                  (!votesLoading || !isEngagementAllowed) &&
                  downVoteIdeaInList(currentIdea?.id)
                }
              >
                {currentIdea?.userVote !== null &&
                currentIdea?.userVote?.type === "DOWN" ? (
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
                  {currentIdea?.downCount}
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
                  {currentIdea?.commentCount}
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
                {currentIdea?.views}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </DashboardPaperCard>

      <IdeaSubmissionDialog
        editIdea={idea}
        showDialog={showDialog}
        onClose={() => setShowDialog(false)}
      />
      <ReportDialog
        open={reportDialogOpen}
        onClose={() => setReportDialogOpen(false)}
        ideaId={currentIdea?.id}
      />
    </React.Fragment>
  );
};

export default IdeaCard;
