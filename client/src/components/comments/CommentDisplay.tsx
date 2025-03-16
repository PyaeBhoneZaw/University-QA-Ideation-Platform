import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  InputAdornment,
  InputBase,
  Menu,
  MenuItem,
  Typography,
  useTheme,
} from "@mui/material";
import { CommentDisplay } from "../../types/comment";
import {
  AccountCircle,
  MoreVert,
  VisibilityOff,
  VisibilityOffOutlined,
} from "@mui/icons-material";
import { formatElapsedTime } from "../../utils/helperFunctions";
import React from "react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useCommentStore } from "../../stores/useCommentStore";
import ConfirmationDialog from "../ConfirmationDialog";
import { useComment } from "../../hooks/comments/useComment";

interface IdeaDetailCardProps {
  comment: CommentDisplay;
}

const Comments = ({ comment }: IdeaDetailCardProps) => {
  const theme = useTheme();
  const { user } = useAuthStore();
  const { editedComment, setEditedComment, editedCommentLoading } =
    useCommentStore();
  const { deleteComment, handleCommentChange, updateComment } = useComment();
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
  const [commentAnchorEl, setCommentAnchorEl] =
    React.useState<null | HTMLElement>(null);
  const commentSettingOpen = Boolean(commentAnchorEl);
  const [showAnonymousMenu, setShowAnonymousMenu] = React.useState(null);
  const showMenuOpen = Boolean(showAnonymousMenu);

  const handleChangeCommentMode = (selectedComment: CommentDisplay) => {
    setIsEditMode(true);
    setCommentAnchorEl(null);
    setEditedComment(selectedComment);
  };
  const showDeleteConfirmation = (selectedComment: CommentDisplay) => {
    setEditedComment(selectedComment);
    setCommentAnchorEl(null);
    setShowDeleteDialog(true);
    console.log(editedComment);
  };
  const handleConfirmDelete = () => {
    if (editedComment?.id && editedComment?.ideaId) {
      deleteComment(editedComment.id, editedComment.ideaId, handleCancelDelete);
    }
  };
  const handleCancelDelete = () => {
    setShowDeleteDialog(false);
  };

  const handleUpdateComment = () => {
    if (editedComment?.id && editedComment?.ideaId) {
      updateComment(editedComment, () => setIsEditMode(false));
    }
  };
  return (
    <Box>
      <Box display="flex" justifyContent="space-between">
        <Box display="flex" alignItems="flex-start" gap={2}>
          {/* Avatar */}
          <Avatar
            sx={{
              width: 40,
              height: 40,
              bgcolor: comment?.isAnonymous
                ? theme.palette.grey[400]
                : theme.palette.primary.dark,
              color: "#fff",
            }}
            component="div"
            onClick={(e) => setShowAnonymousMenu(e.currentTarget)}
          >
            {comment?.isAnonymous ? (
              <VisibilityOffOutlined />
            ) : (
              comment?.author?.fullname?.slice(0, 1)
            )}
          </Avatar>

          {/* Comment Details */}
          <Box>
            {/* Name & Timestamp */}
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" fontWeight="bold">
                {comment?.isAnonymous
                  ? "Anonymous"
                  : comment?.author?.fullname?.trim()}
              </Typography>
              <Typography variant="caption" color="grey">
                {comment?.time ? formatElapsedTime(comment?.time) : "Just now"}
              </Typography>
            </Box>

            {/* Comment Text */}
            <Typography variant="body2" color="text.primary" sx={{ mt: 0.5 }}>
              {isExpanded && comment?.content
                ? comment.content
                : comment?.content && comment.content.length > 100
                ? comment.content.slice(0, 100) + "..."
                : comment?.content}

              {comment?.content?.length &&
                comment?.content?.length > 100 &&
                !isExpanded && (
                  <Button
                    variant="text"
                    color="info"
                    onClick={() => setIsExpanded(true)}
                    sx={{ textTransform: "none", fontWeight: "bold", ml: 1 }}
                  >
                    Read More...
                  </Button>
                )}
            </Typography>
          </Box>
        </Box>
        {!isEditMode && user?.id === comment.authorId && (
          <IconButton
            onClick={(event) => setCommentAnchorEl(event.currentTarget)}
          >
            <MoreVert fontSize="small" />
          </IconButton>
        )}
      </Box>

      {isEditMode && (
        <Box mt={2}>
          <InputBase
            name="content"
            size="small"
            fullWidth
            sx={{ fontSize: 16, outlineColor: theme.palette.secondary.light }}
            autoFocus
            value={editedComment?.content}
            onChange={handleCommentChange}
            endAdornment={
              <InputAdornment position="end">
                {editedComment?.content ? (
                  <Button
                    variant="text"
                    color="info"
                    onClick={handleUpdateComment}
                    disabled={editedCommentLoading}
                  >
                    {editedCommentLoading ? "Saving..." : "Save"}
                  </Button>
                ) : (
                  <Button
                    variant="text"
                    color="info"
                    onClick={() => setIsEditMode(false)}
                  >
                    Cancel
                  </Button>
                )}
              </InputAdornment>
            }
          />
        </Box>
      )}

      <Divider sx={{ my: 1.5 }} />
      <Menu
        anchorEl={commentAnchorEl}
        open={commentSettingOpen}
        onClose={() => setCommentAnchorEl(null)}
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
        <MenuItem onClick={() => handleChangeCommentMode(comment)}>
          Edit
        </MenuItem>

        <MenuItem onClick={() => showDeleteConfirmation(comment)}>
          Delete
        </MenuItem>
      </Menu>
      {/* Show Delete Dialog */}
      <ConfirmationDialog
        open={showDeleteDialog}
        title="Delete Category"
        message="Are you sure you want to delete this comment?"
        loading={editedCommentLoading}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      {/* Anonymous comment option */}
      <Menu
        anchorEl={showAnonymousMenu}
        open={showMenuOpen}
        onClose={() => setShowAnonymousMenu(null)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuItem
          onClick={() =>
            setEditedComment({
              isAnonymous: false,
            })
          }
        >
          <AccountCircle fontSize="small" sx={{ mr: 1 }} />
          Post as {user?.fullname}
        </MenuItem>
        <MenuItem
          onClick={() =>
            setEditedComment({
              isAnonymous: true,
            })
          }
        >
          <VisibilityOff fontSize="small" sx={{ mr: 1 }} />
          Post anonymously
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default Comments;
