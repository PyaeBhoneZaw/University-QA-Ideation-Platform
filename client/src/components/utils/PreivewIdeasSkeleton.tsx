import { CardContent, Box, Divider, Skeleton, Stack } from "@mui/material";

import { IdeaCustomCard } from "../../styles/customStyles";
import React from "react";

const PreivewIdeasSkeleton = () => {
  return (
    <React.Fragment>
      {Array.from({ length: 5 }).map((_, index) => (
        <IdeaCustomCard>
          {/* Header: User info and more icon */}
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Skeleton
                animation="wave"
                variant="circular"
                width={40}
                height={40}
              />
              <Box>
                <Stack direction="column" spacing={1}>
                  <Skeleton animation="wave" height={10} width="50px" />
                  <Skeleton animation="wave" height={10} width="50px" />
                </Stack>
              </Box>
            </Box>
          </Box>

          {/* Content: Title, categories, description */}
          <CardContent sx={{ padding: 0, paddingTop: 1 }}>
            {/* Title */}
            <Skeleton animation="wave" height={20} width="80%" sx={{ mb: 2 }} />

            {/* Category tags */}
            <Stack direction="row" spacing={1}>
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton
                  key={index}
                  width={120}
                  height={40}
                  sx={{
                    borderRadius: 20,
                  }}
                />
              ))}
            </Stack>

            {/* Description */}
            <Skeleton animation="wave" height={130} width="100%" />

            <Divider orientation="horizontal" flexItem />

            {/* Upvote, Downvote, Comments, and Views section */}
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              mt={2}
            >
              {/* Left side: icons + numbers */}
              <Stack direction="row" spacing={8}>
                {/* Votes */}

                <Stack direction="row" spacing={1} alignItems="center">
                  <Skeleton animation="wave" height={30} width={50} />
                  <Skeleton animation="wave" height={30} width={50} />
                </Stack>

                {/* Comments */}
                <Stack direction="row" spacing={1}>
                  <Skeleton animation="wave" height={30} width={50} />
                </Stack>
              </Stack>
              {/* Right side: Views */}
              <Stack direction="row" spacing={1}>
                <Skeleton animation="wave" height={30} width={50} />
              </Stack>
            </Box>
          </CardContent>
        </IdeaCustomCard>
      ))}
    </React.Fragment>
  );
};

export default PreivewIdeasSkeleton;
