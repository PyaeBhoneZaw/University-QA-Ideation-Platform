import React from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/apiConfig";
import {
  showErrorMessage,
  showSuccessMessage,
} from "../../../utils/toastUtils";
import { useCategory } from "../../categories/useCategory";
import { useUserStore } from "../../../stores/useUserStore";
import { User } from "../../../types/user";
import { ReportIdeaListing } from "../../../types/idea";
import useAcademicYears from "../../academic-years/useAcademicYears";

export interface FilterState {
  categoryName?: string;
  departmentName?: string;
}

const defaultFilters: FilterState = {
  categoryName: "",
  departmentName: "",
};

export const useManagerReport = () => {
  const [loading, setLoading] = React.useState(false);
  const [totalIdeas, setTotalIdeas] = React.useState(0);
  const [activeDepartments, setActiveDepartments] = React.useState(0);
  const [reportCategories, setReportCategories] = React.useState(0);
  const [ideasWithoutComments, setIdeasWithoutComments] = React.useState(0);
  const [anonymousIdeas, setAnonymousIdeas] = React.useState(0);
  const [anonymousComments, setAnonymousComments] = React.useState(0);
  const [pendingReviewIdeas, setPendingReviewIdeas] = React.useState(0);
  const [closureDate, setClosureDate] = React.useState("");
  const [finalClosureDate, setFinalClosureDate] = React.useState("");
  const [categoryDistribution, setCategoryDistribution] = React.useState([]);
  const [departmentDistribution, setDepartmentDistribution] = React.useState(
    []
  );
  const [categoryPieData, setCategoryPieData] = React.useState([]);
  const [departmentPieData, setDepartmentPieData] = React.useState([]);
  const [departmentContribution, setDepartmentContribution] = React.useState(
    []
  );
  const [contributionTrend, setContributionTrend] = React.useState([]);
  const [filters, setFilters] = React.useState<FilterState>(defaultFilters);
  const [ideaListings, setIdeaListings] = React.useState<ReportIdeaListing[]>(
    []
  );
  const [ideaListLoading, setIdeaListLoading] = React.useState(false);
  const [exportInProgress, setExportInProgress] = React.useState(false);

  const {
    setUsers,
    updateUserList,
    staffLoading,
    setStaffLoading,
    setStaffsLoading,
  } = useUserStore();

  const { refreshAcademicYears } = useAcademicYears();

  // React.useEffect(() => {
  //   fetchCategories();
  //   fetchIdeaListings();
  // }, []);

  const fetchIdeaListings = async () => {
    setIdeaListLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/reports/qa-manager/idea-listings`,
        { withCredentials: true }
      );
      console.log("Idea Listings:", response?.data);
      if (response?.data?.success) {
        setIdeaListings(response?.data?.result);
      }
    } catch (error) {
      console.error("Error fetching idea listings:", error);
    } finally {
      setIdeaListLoading(false);
    }
  };

  // Get filtered ideas
  const filteredIdeas = React.useMemo(() => {
    return ideaListings.filter((idea) => {
      // Filter by department name if selected
      if (filters.departmentName && filters.departmentName !== "") {
        if (
          idea.departmentName.toLowerCase() !==
          filters.departmentName.toLowerCase()
        ) {
          return false;
        }
      }

      // Filter by category name
      if (filters.categoryName && filters.categoryName !== "") {
        // Check if idea has the selected category
        const hasCategory = idea.categories.some(
          (category) =>
            category.toLowerCase() === filters.categoryName.toLowerCase()
        );
        if (!hasCategory) {
          return false;
        }
      }

      return true;
    });
  }, [ideaListings, filters.departmentName, filters.categoryName]);

  // React.useEffect(() => {
  //   getAllManagerStats();
  //   getContributionTrend();
  // }, []);

  React.useEffect(() => {
    if (categoryDistribution && categoryDistribution.length > 0) {
      const totalIdeas = categoryDistribution.reduce(
        (sum, category) => sum + category.ideaCount,
        0
      );

      const transformedData = categoryDistribution.map((category) => ({
        id: category.id,
        value: parseFloat(((category.ideaCount / totalIdeas) * 100).toFixed(2)),
        label: `${category.name} (${category.ideaCount})`,
      }));

      setCategoryPieData((prev) =>
        JSON.stringify(prev) !== JSON.stringify(transformedData)
          ? transformedData
          : prev
      );
    }
  }, [categoryDistribution]);

  React.useEffect(() => {
    if (departmentDistribution && departmentDistribution.length > 0) {
      const totalIdeas = departmentDistribution.reduce(
        (sum, department) => sum + department.ideasCount,
        0
      );

      const transformedData = departmentDistribution.map((department) => ({
        id: department.id,
        value: parseFloat(
          ((department.ideasCount / totalIdeas) * 100).toFixed(2)
        ),
        label: `${department.name} (${department.ideasCount})`,
      }));

      setDepartmentPieData((prev) =>
        JSON.stringify(prev) !== JSON.stringify(transformedData)
          ? transformedData
          : prev
      );
    }
  }, [departmentDistribution]);

  const getAllManagerStats = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/reports/qa-manager/all`,
        {
          withCredentials: true,
        }
      );
      console.log("Fetched Report", response?.data);
      if (response?.data && response?.data?.success === true) {
        setTotalIdeas(response?.data?.result?.totalIdeas);
        setReportCategories(response?.data?.result?.categories);
        setActiveDepartments(response?.data?.result?.activeDepartments);
        setIdeasWithoutComments(response?.data?.result?.ideasWithoutComments);
        setAnonymousIdeas(response?.data?.result?.anonymousIdeas);
        setAnonymousComments(response?.data?.result?.anonymousComments);
        setPendingReviewIdeas(response?.data?.result?.pendingReviewIdeas);
        setClosureDate(response?.data?.result?.closureDate);
        setFinalClosureDate(response?.data?.result?.finalClosureDate);
        setCategoryDistribution(response?.data?.result?.categoryDistribution);
        setDepartmentDistribution(response?.data?.result?.ideasByDepartment);
        setDepartmentContribution(
          response?.data?.result?.contributorsByDepartment
        );
      }
    } catch (error) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  const getActiveAcademicYearId = async () => {
    const years = await refreshAcademicYears();
    let yearId: number;
    const activeYear = years.find((year) => year.isActive);
    if (!activeYear) {
      yearId = years[0]?.id;
    } else {
      yearId = activeYear?.id;
    }
    console.log("Academic Year Id:", yearId);
    return yearId;
  };

  const getContributionTrend = async (academicYearId?: number) => {
    setLoading(true);
    try {
      const yearId = academicYearId || (await getActiveAcademicYearId());

      const response = await axios.get(
        `${API_BASE_URL}/reports/qa-manager/contribution-trends/${yearId}`,
        {
          withCredentials: true,
        }
      );
      console.log("Fetched Contribution Trend", response?.data);
      if (response?.data && response?.data?.success === true) {
        setContributionTrend(response?.data?.result);
      }
    } catch (error) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  const setFilterValue = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  // Rest of your code remains the same
  const exportIdeas = async () => {
    setExportInProgress(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/ideas/download`, {
        withCredentials: true,
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/zip" });

      const link = document.createElement("a");
      const url = window.URL.createObjectURL(blob);
      link.href = url;

      // set file name
      const contentDisposition = response.headers["content-disposition"];
      const filenameMatch = contentDisposition?.match(/filename="?(.+\.zip)"?/);
      const filename = filenameMatch?.[1] || "ideas-export.zip";

      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      showSuccessMessage("Ideas and attachments downloaded!");
    } catch (error) {
      if (error.response && error.response.status === 403) {
        const blob = error.response.data;
        const text = await blob.text();
        try {
          const json = JSON.parse(text);
          showErrorMessage(json.message);
        } catch (e) {
          console.error("Failed to parse error blob:", e);
        }
      } else {
        showErrorMessage(error);
        console.error("General error:", error.message);
      }
    } finally {
      setExportInProgress(false);
    }
  };

  const fetchAllUsers = async () => {
    setStaffsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/user`, {
        withCredentials: true,
      });
      if (response?.data.success) {
        setUsers(response?.data?.result?.users);
      }
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setStaffsLoading(false);
    }
  };

  // const blockUser = async (user: User) => {
  //   setStaffLoading(true);
  //   try {
  //     const response = await axios.post(
  //       `${API_BASE_URL}/user/${user?.id}/block`,
  //       {},
  //       {
  //         withCredentials: true,
  //       }
  //     );
  //     console.log("Blocked user:", response.data);
  //     if (response?.data.success) {
  //       updateUserList(String(user?.id), {
  //         ...user,
  //         isBlocked: true,
  //       });
  //       showSuccessMessage(user?.fullname + " is blocked!");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     showErrorMessage(error);
  //   } finally {
  //     setStaffLoading(false);
  //   }
  // };

  // const unblockUser = async (user: User) => {
  //   setStaffLoading(true);
  //   try {
  //     const response = await axios.post(
  //       `${API_BASE_URL}/user/${user?.id}/unblock`,
  //       {},
  //       {
  //         withCredentials: true,
  //       }
  //     );
  //     console.log("Unblocked user:", response.data);
  //     if (response?.data.success) {
  //       updateUserList(String(user?.id), {
  //         ...user,
  //         isBlocked: false,
  //       });
  //       showSuccessMessage(user?.fullname + " is unblocked!");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     showErrorMessage(error);
  //   } finally {
  //     setStaffLoading(false);
  //   }
  // };

  const disableUser = async (user: User) => {
    setStaffLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/user/${user?.id}/disable`,
        {},
        {
          withCredentials: true,
        }
      );
      console.log("Disabled user:", response.data);
      if (response?.data.success) {
        updateUserList(String(user?.id), {
          ...user,
          isDisabled: true,
        });
        showSuccessMessage(user?.fullname + " is disabled!");
      }
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setStaffLoading(false);
    }
  };

  const enableUser = async (user: User) => {
    setStaffLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/user/${user?.id}/enable`,
        {},
        {
          withCredentials: true,
        }
      );
      console.log("Enabled user:", response.data);
      if (response?.data.success) {
        updateUserList(String(user?.id), {
          ...user,
          isDisabled: false,
        });
        showSuccessMessage(user?.fullname + " is enabled!");
      }
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setStaffLoading(false);
    }
  };

  const userActions = {
    fetchAllUsers,
    //blockUser,
    //unblockUser,
    disableUser,
    enableUser,
    staffLoading,
  };

  return {
    loading,
    filters,
    totalIdeas,
    activeDepartments,
    reportCategories,
    ideasWithoutComments,
    anonymousIdeas,
    anonymousComments,
    pendingReviewIdeas,
    closureDate,
    finalClosureDate,
    categoryDistribution,
    departmentDistribution,
    categoryPieData,
    departmentPieData,
    departmentContribution,
    contributionTrend,
    setFilters,
    setFilterValue,
    resetFilters,
    exportIdeas,
    exportInProgress,
    ideaListings,
    filteredIdeas,
    ideaListLoading,
    userActions,
    fetchIdeaListings,
    getAllManagerStats,
    getContributionTrend,
  };
};
