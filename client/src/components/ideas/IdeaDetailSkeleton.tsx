import React from "react";
import { Skeleton, Box, Card, Divider } from "@mui/material";

const IdeaDetailCardSkeleton = () => {
  return (
    <Card sx={{ padding: 2, marginBottom: 2 }}>
      {/* Header Skeleton */}
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box display="flex" alignItems="center">
          <Skeleton variant="circular" width={50} height={50} />
          <Box ml={2}>
            <Skeleton variant="text" width={100} height={20} />
            <Skeleton variant="text" width={60} height={15} />
          </Box>
        </Box>
        <Skeleton variant="circular" width={24} height={24} />
      </Box>

      {/* Content Skeleton */}
      <Box mt={2}>
        <Skeleton variant="text" width="80%" height={25} />
        <Box display="flex" mt={1} gap={1}>
          <Skeleton variant="rectangular" width={60} height={20} />
          <Skeleton variant="rectangular" width={60} height={20} />
          <Skeleton variant="rectangular" width={60} height={20} />
        </Box>
        <Skeleton
          variant="text"
          width="100%"
          height={50}
          sx={{ marginTop: 2 }}
        />
      </Box>

      {/* File Attachment Skeleton */}
      <Box mt={2}>
        <Skeleton variant="rectangular" width={120} height={30} />
      </Box>

      {/* Divider */}
      <Skeleton
        variant="rectangular"
        width="100%"
        height={1}
        sx={{ marginY: 2 }}
      />

      {/* Actions Skeleton */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Skeleton variant="text" width={180} height={20} />
        <Skeleton variant="text" width={80} height={20} />
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          mt: 5,
          mb: 2,
        }}
      >
        {/* Avatar Skeleton */}
        <Skeleton variant="circular" width={40} height={40} sx={{ mr: 2 }} />

        <Box
          sx={{
            display: "flex",
            flexGrow: 1,
            alignItems: "center",
            borderBottom: "1px solid #ccc",
          }}
        >
          {/* Input Skeleton */}
          <Skeleton variant="text" width="100%" height={40} />

          {/* Send Button Skeleton */}
          <Skeleton variant="circular" width={30} height={30} sx={{ ml: 1 }} />
        </Box>
      </Box>
      {/* Divider */}
      <Divider sx={{ my: 1.5 }} />
      {/* Comment Content Section */}
      {Array.from({ length: 2 }).map((_, index) => (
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
          <Skeleton variant="text" width="100%" height={20} sx={{ my: 2 }} />
          <Skeleton variant="text" width="90%" height={20} />
          <Skeleton variant="text" width="80%" height={20} />

          {/* Divider */}
          <Divider sx={{ my: 1.5 }} />
        </Box>
      ))}
    </Card>
  );
};

export default IdeaDetailCardSkeleton;
