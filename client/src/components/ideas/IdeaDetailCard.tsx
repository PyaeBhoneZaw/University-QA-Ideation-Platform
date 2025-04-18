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
  Button,
  Tooltip,
  Avatar,
  InputBase,
  CircularProgress,
  Skeleton,
  FormControl,
  Alert,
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
import timeAgo, { formatFileName } from "../../utils/helperFunctions";
import {
  ArrowBackIosNewOutlined,
  Attachment,
  ChatBubbleOutlineSharp,
  Send,
  VisibilityOff,
  VisibilityOffOutlined,
} from "@mui/icons-material";
import IdeaSubmissionDialog from "./IdeaSubmissionDialog";
import { useIdeaStore } from "../../stores/useIdeaStore";
import { useIdeaInteraction } from "../../hooks/ideas/useIdeaInteraction";
import { useAuthStore } from "../../stores/useAuthStore";
import { useComment } from "../../hooks/comments/useComment";
import { useCommentStore } from "../../stores/useCommentStore";
import Comments from "../comments/CommentDisplay";
import { Link } from "react-router-dom";
import ReportDialog from "../ReportDialog";
import useAcademicYears from "../../hooks/academic-years/useAcademicYears";

interface IdeaDetailCardProps {
  idea: DisplayIdea;
  currentUserId: number | undefined;
}

const IdeaDetailCard: React.FC<IdeaDetailCardProps> = ({
  idea,
  currentUserId,
}) => {
  const theme = useTheme();
  const { user } = useAuthStore();
  const { commentList, commentListLoading } = useCommentStore();
  const { interactions } = useIdeaInteraction();
  const { upVoteIdea, downVoteIdea, votesLoading } = interactions;
  const { addNewComment, newComment, setNewComment, commentLoading } =
    useComment();
  const { recentFinalDate, currentTerm, refreshAcademicYears } =
    useAcademicYears();
  const time = idea.createdTime ? timeAgo(idea.createdTime) : "";

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const moreIconOpen = Boolean(anchorEl);
  const { setIdea, ideaOnFeed, setIdeaOnFeed } = useIdeaStore();
  const [showDialog, setShowDialog] = React.useState(false);
  const [showAll, setShowAll] = React.useState(false);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);

  const [sendMenuAnchorEl, setSendMenuAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const sendMenuOpen = Boolean(sendMenuAnchorEl);

  //ReadOnly
  const restrictedRoles = ["QA_MANAGER", "QA_COOR", "ADMIN"];
  const isReadOnly = user && restrictedRoles.includes(user.role);

  const handleAnonymousSubmission = (value: boolean) => {
    setNewComment({
      ...newComment,
      anonymous: value,
    });
    setSendMenuAnchorEl(null);
  };

  const showDialogEdit = (selectedIdea: any) => {
    setIdea({
      id: selectedIdea.id,
      title: selectedIdea.title,
      description: selectedIdea.description,
      categoryIds: selectedIdea.categories.map(
        (cat: { categoryId: number }) => {
          return cat.categoryId;
        }
      ),
      attachedFile: selectedIdea.attachedFile,
      termsChecked: true,
      isAnonymous: selectedIdea.isAnonymous,
      isEditing: true,
    });
    setShowDialog(true);
    console.log(selectedIdea);
  };

  React.useEffect(() => {
    setNewComment({
      ideaId: idea.id,
      content: "",
      anonymous: false,
    });
  }, [commentListLoading, idea]);

  React.useEffect(() => {
    setIdeaOnFeed(idea);
    console.log("Idea On Feed:", idea);
  }, []);

  React.useEffect(() => {
    refreshAcademicYears();
  }, []);

  const now = new Date();
  const ideaDate = new Date(idea?.createdTime);
  const start = new Date(currentTerm?.startDate);
  const finalClosure = new Date(currentTerm?.finalDate);

  const isEngagementAllowed =
    ideaDate >= start &&
    ideaDate <= finalClosure &&
    now >= start &&
    now <= finalClosure;

  return (
    <React.Fragment>
      <Box
        mt={4}
        display="flex"
        alignItems="center"
        component={Link}
        to={user?.role === "STAFF" ? "/" : "/ideas"}
        gap={2}
        sx={{ cursor: "pointer", textDecoration: "none" }}
      >
        <IconButton>
          <ArrowBackIosNewOutlined />
        </IconButton>
        <Typography
          color="secondary"
          variant="subtitle1"
          fontWeight="medium"
          fontStyle="italic"
        >
          Back to ideas
        </Typography>
      </Box>
      <DashboardPaperCard sx={{ pt: 3, px: 4, mb: 1, mt: 3 }}>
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
              {ideaOnFeed?.isAnonymous ? (
                <VisibilityOff />
              ) : (
                user?.fullname.slice(0, 1)
              )}
            </Avatar>
            <Box>
              <Typography
                variant="subtitle2"
                color={theme.palette.text.primary}
              >
                {ideaOnFeed?.isAnonymous
                  ? "Anonymous"
                  : `${ideaOnFeed?.author.fullname}`}
              </Typography>

              <Typography variant="caption" color={theme.palette.primary.dark}>
                {time}
              </Typography>
            </Box>
          </Box>
          {user?.role === "STAFF" && isEngagementAllowed && (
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
            {currentUserId !== ideaOnFeed?.authorId && (
              <MenuItem
                onClick={() => {
                  setReportDialogOpen(true);
                  setAnchorEl(null);
                }}
              >
                Report
              </MenuItem>
            )}
            {currentUserId === ideaOnFeed?.authorId && (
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
          >
            {ideaOnFeed?.title}
          </Typography>

          {/* Category tags */}
          <Box sx={{ display: "flex", flexWrap: "wrap" }}>
            {ideaOnFeed?.categories && ideaOnFeed?.categories.length > 0 ? (
              <>
                {ideaOnFeed?.categories
                  .slice(0, showAll ? ideaOnFeed?.categories.length : 3)
                  .map((item, index) => (
                    <CategoryChip key={index}>
                      <Typography
                        variant="caption"
                        color={theme.palette.info.main}
                      >
                        {item.category.name}
                      </Typography>
                    </CategoryChip>
                  ))}

                {ideaOnFeed?.categories.length > 3 && !showAll && (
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
            sx={{ marginY: 2 }}
            color={theme.palette.text.primary}
          >
            {ideaOnFeed?.description}
          </Typography>
          {/* File attachment */}
          {idea?.attachedFile && (
            <Box py={1} mr={3}>
              <Tooltip title={idea?.attachedFile}>
                <Button
                  startIcon={<Attachment />}
                  variant="text"
                  sx={{
                    color: theme.palette.primary.contrastText,
                    boxShadow: "none",
                    background: "#eee",
                  }}
                  onClick={() => window.open(idea?.attachedFile, "_blank")}
                >
                  {formatFileName(idea?.attachedFile)}
                </Button>
              </Tooltip>
            </Box>
          )}

          <Divider orientation="horizontal" flexItem sx={{ my: 1 }} />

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
                  (!isReadOnly || !isEngagementAllowed) && upVoteIdea(idea?.id)
                }
              >
                {ideaOnFeed?.userVote != null &&
                ideaOnFeed?.userVote?.type === "UP" ? (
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
                <Typography variant="caption" color="info">
                  {ideaOnFeed?.upCount}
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
                onClick={() =>
                  (!isReadOnly || !isEngagementAllowed) &&
                  downVoteIdea(idea?.id)
                }
                disabled={votesLoading || isReadOnly || !isEngagementAllowed}
              >
                {ideaOnFeed?.userVote != null &&
                ideaOnFeed?.userVote?.type === "DOWN" ? (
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
                  {ideaOnFeed?.downCount}
                </Typography>
              </VoteIconBox>

              {/* Comments */}
              <VoteIconBox>
                <ChatBubbleOutlineSharp
                  fontSize="small"
                  color="secondary"
                  sx={{ marginRight: 1 }}
                />
                <Typography variant="caption" color="text.primary">
                  {ideaOnFeed?.commentCount}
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
                {ideaOnFeed?.views}
              </Typography>
            </Box>
          </Box>
        </CardContent>

        <Box py={3}>
          {!isReadOnly && isEngagementAllowed && (
            <FormControl fullWidth variant="standard">
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  width: "100%",
                  mt: 2,
                  mb: 2,
                }}
              >
                {/* User avatar */}
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    mr: 2,
                    cursor: "pointer",
                    bgcolor: theme.palette.grey[400],
                  }}
                  component="div"
                  onClick={(e) => setSendMenuAnchorEl(e.currentTarget)}
                >
                  {newComment?.anonymous ? (
                    <VisibilityOffOutlined />
                  ) : (
                    user?.fullname.slice(0, 1)
                  )}
                </Avatar>

                <Box
                  sx={{
                    display: "flex",
                    flexGrow: 1,
                    alignItems: "center",
                    borderBottom: "1px solid #ccc",
                  }}
                >
                  <InputBase
                    fullWidth
                    placeholder="Add A Comment..."
                    value={newComment?.content}
                    name="content"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      setNewComment({
                        ...newComment,
                        content: e.target.value,
                      });
                    }}
                    sx={{
                      fontSize: "1rem",
                      py: 1,
                    }}
                  />

                  {/* Send button */}
                  <IconButton
                    color="secondary"
                    disabled={commentLoading}
                    onClick={() => addNewComment(idea?.id)}
                  >
                    {commentLoading ? (
                      <CircularProgress color="primary" size={18} />
                    ) : (
                      <Send fontSize="small" />
                    )}
                  </IconButton>
                </Box>
              </Box>
              <Alert severity="info" sx={{ mt: 1 }}>
                <span
                  style={{
                    color: theme.palette.info.main,
                    fontSize: 14,
                    fontStyle: "italic",
                  }}
                >
                  Please click avatar to choose post as options
                </span>
              </Alert>
            </FormControl>
          )}
          {!isReadOnly && isEngagementAllowed && <Divider sx={{ my: 3 }} />}
          <Box
            py={1}
            overflow="auto"
            sx={{
              maxHeight: 300,
            }}
          >
            {/* Comment List Loading */}
            {commentListLoading &&
              Array.from({ length: 3 }).map((_, index) => (
                <Box key={index}>
                  <Box display="flex" gap={2} alignItems="center">
                    {/* Avatar Skeleton */}
                    <Skeleton variant="circular" width={40} height={40} />

                    <Box display="flex" flexDirection="column">
                      {/* Name Skeleton */}
                      <Skeleton variant="text" width={100} height={20} />

                      {/* Time Skeleton */}
                      <Skeleton variant="text" width={60} height={15} />
                    </Box>
                  </Box>

                  {/* Comment Content Skeleton */}
                  <Skeleton
                    variant="text"
                    width="100%"
                    height={20}
                    sx={{ my: 2 }}
                  />
                  <Skeleton variant="text" width="90%" height={20} />
                  <Skeleton variant="text" width="80%" height={20} />

                  {/* Divider */}
                  <Divider sx={{ my: 1.5 }} />
                </Box>
              ))}
            {!commentListLoading &&
              commentList?.map((cmmt) => {
                return (
                  <Comments
                    comment={cmmt}
                    key={cmmt.id}
                    isEngagementAllowed={isEngagementAllowed}
                  />
                );
              })}{" "}
          </Box>
          {/* Anonymous comment option */}
          <Menu
            anchorEl={sendMenuAnchorEl}
            open={sendMenuOpen}
            onClose={() => setSendMenuAnchorEl(null)}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <MenuItem onClick={() => handleAnonymousSubmission(false)}>
              <AccountCircleIcon fontSize="small" sx={{ mr: 1 }} />
              Post as {user?.fullname}
            </MenuItem>
            <MenuItem onClick={() => handleAnonymousSubmission(true)}>
              <VisibilityOff fontSize="small" sx={{ mr: 1 }} />
              Post anonymously
            </MenuItem>
          </Menu>
        </Box>
      </DashboardPaperCard>

      <IdeaSubmissionDialog
        editIdea={idea}
        showDialog={showDialog}
        onClose={() => setShowDialog(false)}
      />
      <ReportDialog
        open={reportDialogOpen}
        onClose={() => setReportDialogOpen(false)}
        ideaId={idea.id}
      />
    </React.Fragment>
  );
};

export default IdeaDetailCard;
