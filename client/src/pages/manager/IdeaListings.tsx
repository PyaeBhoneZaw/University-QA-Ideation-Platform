import React, { useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Typography,
  Tooltip,
  Avatar,
  useMediaQuery,
  useTheme,
  Skeleton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { styled, alpha } from "@mui/material/styles";
import { DisplayIdea } from "../../types/idea";
import { Category } from "../../types/category";
import { Department } from "../../types/department";
import {
  BodyTableCell,
  CategoryChip,
  CustomTableCell,
  EngagementChip,
} from "../../styles/customStyles";
import { useNavigate } from "react-router-dom";
import SkeletonTable from "../../components/utils/SkeletonTable";

interface IdeaListingsProps {
  loading: boolean;
  ideas: DisplayIdea[];
  categories: Category[];
  departments: Department[];
}

const IdeaListings: React.FC<IdeaListingsProps> = ({
  loading,
  ideas,
  categories,
  departments,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [departmentFilter, setDepartmentFilter] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [sortField, setSortField] = useState<string>("title");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const [selectedIdea, setSelectedIdea] = useState<string | null>(null);
  const [revealedAuthors, setRevealedAuthors] = useState<
    Record<string, boolean>
  >({});

  // anonymous reveal
  const toggleAuthorReveal = (ideaId: string) => {
    setRevealedAuthors((prev) => ({
      ...prev,
      [ideaId]: !prev[ideaId],
    }));
  };

  //  for demo
  const getRandomEngagement = () => {
    return Math.floor(Math.random() * 100);
  };

  // Get engagement level based on percentage
  const getEngagementLevel = (engagement: number) => {
    if (engagement >= 70) return "high";
    if (engagement >= 40) return "medium";
    return "low";
  };

  // Pagination
  const paginatedIdeas = ideas?.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <>
      {loading ? (
        <SkeletonTable rows={5} columns={6} />
      ) : (
        <TableContainer
          component={Paper}
          sx={{
            overflow: "auto",
            marginTop: 2,
            boxShadow: 1,
            borderRadius: 2,
          }}
        >
          <Table stickyHeader size="small" sx={{ minWidth: 1024 }}>
            <TableHead>
              <TableRow>
                <CustomTableCell
                  sx={{
                    cursor: "pointer",
                    minWidth: 200,
                  }}
                >
                  Title
                </CustomTableCell>

                <CustomTableCell
                  sx={{
                    cursor: "pointer",
                    minWidth: 140,
                  }}
                >
                  Author
                </CustomTableCell>

                <CustomTableCell
                  sx={{
                    cursor: "pointer",
                    minWidth: 100,
                  }}
                >
                  Department
                </CustomTableCell>

                <CustomTableCell sx={{ minWidth: 120 }}>
                  Category
                </CustomTableCell>
                <CustomTableCell sx={{ minWidth: 100 }}>
                  Eng. (%)
                </CustomTableCell>
                <CustomTableCell align="center" sx={{ width: 80 }}>
                  Action
                </CustomTableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedIdeas.map((idea) => {
                const engagement = getRandomEngagement();
                const isRevealed = revealedAuthors[idea.id] || false;
                const engagementLevel = getEngagementLevel(engagement);

                return (
                  <TableRow key={idea.id} hover>
                    <BodyTableCell
                      sx={{
                        fontWeight: "500",
                      }}
                    >
                      <Tooltip title={idea.title} placement="top-start">
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          {idea.title.length > 40
                            ? idea.title.substring(0, 40) + "..."
                            : idea.title}
                        </Box>
                      </Tooltip>
                    </BodyTableCell>

                    <BodyTableCell
                      onClick={() => {
                        if (idea.isAnonymous) {
                          toggleAuthorReveal(idea.id);
                        }
                      }}
                      sx={{
                        cursor: idea.isAnonymous ? "pointer" : "default",
                        transition: "all 0.3s ease",
                        "&:hover": idea.isAnonymous
                          ? {
                              bgcolor: alpha(theme.palette.primary.light, 0.1),
                            }
                          : {},
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        {idea.isAnonymous && (
                          <Avatar
                            sx={{
                              width: isMobile ? 24 : 28,
                              height: isMobile ? 24 : 28,
                              bgcolor: "grey.300",
                              fontSize: isMobile ? "0.75rem" : "0.875rem",
                              color: theme.palette.text.primary,
                              transition: "all 0.3s ease",
                            }}
                          >
                            {isRevealed ? (
                              <Visibility
                                fontSize="small"
                                sx={{
                                  cursor: "pointer",
                                  fontSize: isMobile ? 16 : 18,
                                }}
                              />
                            ) : (
                              <VisibilityOff
                                fontSize="small"
                                sx={{
                                  cursor: "pointer",
                                  fontSize: isMobile ? 16 : 18,
                                }}
                              />
                            )}
                          </Avatar>
                        )}

                        <Typography
                          variant="body2"
                          sx={{
                            cursor: idea.isAnonymous ? "pointer" : "default",
                            fontWeight: 400,
                            fontSize: isMobile ? "0.75rem" : "0.875rem",
                          }}
                        >
                          {idea.isAnonymous
                            ? isRevealed
                              ? idea.author.fullname
                              : "Anonymous"
                            : idea.author.fullname}
                        </Typography>
                      </Box>
                    </BodyTableCell>

                    <BodyTableCell>{idea.author.departmentId}</BodyTableCell>

                    <BodyTableCell sx={{ maxWidth: "250px" }}>
                      <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
                        {idea?.categories?.slice(0, 1).map((cat) => (
                          <CategoryChip
                            key={cat?.category?.id}
                            size={isMobile ? "small" : "medium"}
                          >
                            {cat.category.name}
                          </CategoryChip>
                        ))}
                        {idea?.categories?.length > 1 && (
                          <Tooltip
                            title={idea.categories
                              .slice(1)
                              .map((cat) => cat.category.name)
                              .join(", ")}
                          >
                            <CategoryChip size={isMobile ? "small" : "medium"}>
                              +{idea.categories.length - 1}
                            </CategoryChip>
                          </Tooltip>
                        )}
                      </Box>
                    </BodyTableCell>

                    <BodyTableCell align="center">
                      <EngagementChip
                        label={`${engagement}%`}
                        className={engagementLevel}
                        size="small"
                      />
                    </BodyTableCell>

                    <BodyTableCell align="center">
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/ideas/${idea?.id}`)}
                        >
                          <Visibility
                            sx={{ color: "gray", fontSize: isMobile ? 16 : 20 }}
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
      )}
      {/* <Divider sx={{ my: { xs: 1.5, sm: 2 } }} /> */}

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "flex-end",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 1, sm: 0 },
          my: 2,
        }}
      >
        {loading ? (
          <Skeleton width={120} height={20} />
        ) : (
          <Typography variant="body2" color="gray">
            {ideas?.length} ideas found
          </Typography>
        )}

        {/* <TablePagination
            rowsPerPageOptions={isMobile ? [5, 10] : [5, 10, 25, 50]}
            component="div"
            count={filteredIdeas.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(event, newPage) => setPage(newPage)}
            onRowsPerPageChange={(event) => {
              setRowsPerPage(parseInt(event.target.value, 10));
              setPage(0);
            }}
            sx={{
              ".MuiTablePagination-toolbar": {
                paddingLeft: 0,
                flexWrap: "wrap",
              },
              ".MuiTablePagination-selectLabel, .MuiTablePagination-input, .MuiTablePagination-displayedRows":
                {
                  m: 0,
                  fontSize: isMobile ? "0.75rem" : "0.875rem",
                },
              ".MuiTablePagination-actions": {
                marginLeft: isMobile ? 0 : 2,
              },
            }}
          /> */}
      </Box>
    </>
  );
};

export default IdeaListings;
