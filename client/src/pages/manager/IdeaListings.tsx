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
  alpha,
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
import { getIdeaEngagementColorVariant } from "../../utils/chipHelpers";

interface IdeaListingsProps {
  loading: boolean;
  ideas: ReportIdeaListing[];
  categoryFilter?: string;
}

const IdeaListings: React.FC<IdeaListingsProps> = ({
  loading,
  ideas,
  categoryFilter = "",
}) => {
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

  const getReorderedCategories = (categories: string[], filter?: string) => {
    if (!filter || filter === "") return categories;

    const filterIndex = categories.findIndex(
      (cat) => cat.toLowerCase() === filter.toLowerCase()
    );

    if (filterIndex === -1) return categories;

    return [
      categories[filterIndex],
      ...categories.filter((_, idx) => idx !== filterIndex),
    ];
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
      <ArrowDownward sx={{ fontSize: 18, color: "primary.dark" }} />
    ) : (
      <ArrowUpward sx={{ fontSize: 18, color: "primary.dark" }} />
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
            <Table stickyHeader size="small" sx={{ minWidth: 1200 }}>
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
                {paginatedIdeas?.map((idea) => {
                  const variant = getIdeaEngagementColorVariant(
                    idea.engagementPercentage
                  );
                  // Reorder categories
                  const orderedCategories = getReorderedCategories(
                    idea.categories,
                    categoryFilter
                  );

                  return (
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
                        <Tooltip title={orderedCategories.join(", ")}>
                          <CategoryChip size={isMobile ? "small" : "medium"}>
                            {orderedCategories[0]}
                          </CategoryChip>
                        </Tooltip>
                        {orderedCategories.length > 1 && (
                          <Tooltip
                            title={orderedCategories.slice(1).join(", ")}
                          >
                            <CategoryChip size={isMobile ? "small" : "medium"}>
                              +{orderedCategories.length - 1}
                            </CategoryChip>
                          </Tooltip>
                        )}
                      </BodyTableCell>

                      <BodyTableCell align="center">
                        <EngagementChip
                          sx={{
                            bgcolor: alpha(theme.palette[variant]?.main, 0.2),
                            color: theme.palette[variant]?.main,
                          }}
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
                              sx={{
                                color: "gray",
                                fontSize: isMobile ? 16 : 20,
                              }}
                            />
                          </IconButton>
                        </Tooltip>
                      </BodyTableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
          {!loading && (
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: { xs: "center", sm: "space-between" },
                alignItems: "center",
                width: "100%",
                gap: { xs: 2, sm: 0 },
              }}
            >
              <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, page) => setCurrentPage(page)}
                  variant="outlined"
                  shape="rounded"
                  sx={{ my: 2 }}
                />
              </Box>
              <Typography
                variant="body2"
                color="gray"
                sx={{
                  alignSelf: { xs: "flex-end", sm: "center" },
                  mr: { xs: 1, sm: 0 },
                }}
              >
                {paginatedIdeas.length} rows found
              </Typography>
            </Box>
          )}
        </>
      )}
    </>
  );
};

export default IdeaListings;
