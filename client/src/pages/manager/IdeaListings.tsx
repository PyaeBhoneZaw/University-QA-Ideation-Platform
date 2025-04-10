import React, { useMemo, useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Avatar,
  Typography,
  IconButton,
  useMediaQuery,
  useTheme,
  Stack,
  Pagination,
} from "@mui/material";
import {
  ArrowDownward,
  ArrowUpward,
  Sort,
  Visibility,
} from "@mui/icons-material";
import {
  CustomTableCell,
  BodyTableCell,
  EngagementChip,
  CategoryChip,
} from "../../styles/customStyles";
import { useNavigate } from "react-router-dom";
import SkeletonTable from "../../components/utils/SkeletonTable";
import { ReportIdeaListing } from "../../types/idea";

interface IdeaListingsProps {
  loading: boolean;
  ideas: ReportIdeaListing[];
}

const IdeaListings: React.FC<IdeaListingsProps> = ({ loading, ideas }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const [sortConfig, setSortConfig] = useState<{
    field: "title" | "author" | "engagement";
    direction: "asc" | "desc";
  }>({
    field: "title",
    direction: "asc",
  });

  // Pagination
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(ideas?.length / itemsPerPage);

  const sortedIdeas = useMemo(() => {
    return [...ideas].sort((a, b) => {
      let valueA: string | number, valueB: string | number;

      if (sortConfig.field === "title") {
        valueA = a.title.toLowerCase().trim();
        valueB = b.title.toLowerCase().trim();
      } else if (sortConfig.field === "author") {
        valueA = a.authorName.toLowerCase().trim();
        valueB = b.authorName.toLowerCase().trim();
      } else if (sortConfig.field === "engagement") {
        valueA = parseFloat(String(a.engagementPercentage).replace("%", ""));
        valueB = parseFloat(String(b.engagementPercentage).replace("%", ""));
      } else {
        return 0;
      }

      if (valueA < valueB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valueA > valueB) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [ideas, sortConfig]);

  const paginatedIdeas = useMemo(() => {
    return sortedIdeas.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [sortedIdeas, currentPage]);

  const handleSort = (field: "title" | "author" | "engagement") => {
    setSortConfig((prevConfig) => ({
      field,
      direction:
        prevConfig.field === field && prevConfig.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const getDisplayCategories = (
    categories: string[],
    selectedCategory: string | null
  ) => {
    if (!selectedCategory) return categories;
    const matchIndex = categories.findIndex((cat) => cat === selectedCategory);
    if (matchIndex === -1) return categories;

    const newOrder = [
      categories[matchIndex],
      ...categories.filter((cat, idx) => idx !== matchIndex),
    ];
    return newOrder;
  };

  const CustomSortIcon = ({
    active,
    direction,
  }: {
    active: boolean;
    direction: "asc" | "desc";
  }) => {
    if (!active) return <ArrowDownward sx={{ fontSize: 18, color: "gray" }} />;
    return direction === "asc" ? (
      <ArrowUpward sx={{ fontSize: 18, color: "primary.dark" }} />
    ) : (
      <ArrowDownward sx={{ fontSize: 18, color: "primary.dark" }} />
    );
  };

  return (
    <>
      {loading ? (
        <SkeletonTable rows={5} columns={6} />
      ) : (
        <>
          <TableContainer
            component={Paper}
            sx={{ marginTop: 2, boxShadow: 1, borderRadius: 2 }}
          >
            <Table stickyHeader size="small" sx={{ minWidth: 1024 }}>
              <TableHead>
                <TableRow>
                  <CustomTableCell sx={{ cursor: "pointer", minWidth: 200 }}>
                    <TableSortLabel
                      active={sortConfig?.field === "title"}
                      direction={sortConfig?.direction}
                      onClick={() => handleSort("title")}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "title"}
                          direction={sortConfig.direction}
                        />
                      )}
                      sx={{
                        ".MuiTableSortLabel-icon": {
                          color: `${theme.palette.primary.dark} !important`,
                        },
                        "&:hover": {
                          color: "primary.dark",
                        },
                      }}
                    >
                      Title
                    </TableSortLabel>
                  </CustomTableCell>

                  <CustomTableCell sx={{ cursor: "pointer", minWidth: 140 }}>
                    <TableSortLabel
                      active={sortConfig?.field === "author"}
                      direction={sortConfig?.direction}
                      sx={{
                        ".MuiTableSortLabel-icon": {
                          color: `${theme.palette.primary.dark} !important`,
                        },
                        "&:hover": {
                          color: "primary.dark",
                        },
                      }}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "author"}
                          direction={sortConfig.direction}
                        />
                      )}
                      onClick={() => handleSort("author")}
                    >
                      Author
                    </TableSortLabel>
                  </CustomTableCell>

                  <CustomTableCell sx={{ minWidth: 120 }}>
                    Department
                  </CustomTableCell>
                  <CustomTableCell sx={{ minWidth: 120 }}>
                    Category
                  </CustomTableCell>
                  <CustomTableCell sx={{ cursor: "pointer", minWidth: 100 }}>
                    <TableSortLabel
                      active={sortConfig?.field === "engagement"}
                      direction={sortConfig?.direction}
                      IconComponent={() => (
                        <CustomSortIcon
                          active={sortConfig.field === "engagement"}
                          direction={sortConfig.direction}
                        />
                      )}
                      onClick={() => handleSort("engagement")}
                      sx={{
                        ".MuiTableSortLabel-icon": {
                          color: `${theme.palette.primary.dark} !important`,
                        },
                        "&:hover": {
                          color: "primary.dark",
                        },
                      }}
                    >
                      Eng. (%)
                    </TableSortLabel>
                  </CustomTableCell>
                  <CustomTableCell align="center" sx={{ width: 80 }}>
                    Action
                  </CustomTableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {paginatedIdeas?.map((idea) => (
                  <TableRow key={idea.ideaId}>
                    <BodyTableCell
                      sx={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        maxWidth: 170,
                      }}
                    >
                      {idea.title}
                    </BodyTableCell>
                    <BodyTableCell>{idea.authorName}</BodyTableCell>
                    <BodyTableCell
                      sx={{
                        maxWidth: 180,
                      }}
                    >
                      {idea.departmentName}
                    </BodyTableCell>

                    <BodyTableCell sx={{ maxWidth: "250px" }}>
                      <Tooltip
                        title={idea.categories.map((cat) => cat).join(", ")}
                      >
                        <CategoryChip size={isMobile ? "small" : "medium"}>
                          {idea.categories[0]}
                        </CategoryChip>
                        {idea?.categories?.length > 1 && (
                          <CategoryChip size={isMobile ? "small" : "medium"}>
                            +{idea.categories.length - 1}
                          </CategoryChip>
                        )}
                      </Tooltip>
                    </BodyTableCell>

                    <BodyTableCell align="center">
                      <EngagementChip
                        label={`${idea.engagementPercentage}%`}
                        size="small"
                      />
                    </BodyTableCell>

                    <BodyTableCell align="center">
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/ideas/${idea.ideaId}`)}
                        >
                          <Visibility
                            sx={{ color: "gray", fontSize: isMobile ? 16 : 20 }}
                          />
                        </IconButton>
                      </Tooltip>
                    </BodyTableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Stack spacing={4} alignItems="center" sx={{ mt: 3 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(_, page) => setCurrentPage(page)}
              variant="outlined"
              shape="rounded"
            />
          </Stack>
        </>
      )}
    </>
  );
};

export default IdeaListings;
