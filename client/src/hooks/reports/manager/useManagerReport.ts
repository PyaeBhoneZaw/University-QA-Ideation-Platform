import React from "react";
import axios from "axios";
import { useIdeas } from "../../ideas/useIdeas";
import { useIdeaStore } from "../../../stores/useIdeaStore";
import { API_BASE_URL } from "../../../utils/apiConfig";
import {
  showErrorMessage,
  showSuccessMessage,
} from "../../../utils/toastUtils";
import { useCategory } from "../../categories/useCategory";
import { useDepartment } from "../../departments/useDepartment";
import { useUserStore } from "../../../stores/useUserStore";
import { User } from "../../../types/user";

export interface FilterState {
  categoryIds?: string;
  departmentId?: number;
  orderStrategy?: "mostComments" | "mostRecent" | "popular" | "mostViewed";
  searchQuery?: string;
}

const defaultFilters: FilterState = {
  categoryIds: "",
  departmentId: undefined,
  orderStrategy: "mostRecent",
  searchQuery: "",
};

export const useManagerReport = () => {
  const [loading, setLoading] = React.useState(false);
  const [totalIdeas, setTotalIdeas] = React.useState(0);
  const [activeDepartments, setActiveDepartments] = React.useState(0);
  const [reportCategories, setReportCategories] = React.useState(0);
  const [ideasWithoutComments, setIdeasWithoutComments] = React.useState(0);
  const [anonymousIdeas, setAnonymousIdeas] = React.useState(0);
  const [pendingReviewIdeas, setPendingReviewIdeas] = React.useState(0);
  const [closureDate, setClosureDate] = React.useState("");
  const [finalClosureDate, setFinalClosureDate] = React.useState("");
  const [categoryDistribution, setCategoryDistribution] = React.useState([]);
  const [departmentDistribution, setDepartmentDistribution] = React.useState([]);
  const [categoryPieData, setCategoryPieData] = React.useState([]);
  const [departmentPieData, setDepartmentPieData] = React.useState([]);
  const [departmentContribution, setDepartmentContribution] = React.useState([]);
  const [contributionTrend, setContributionTrend] = React.useState([]);
  const { debouncedFetchIdeas } = useIdeas();
  const { fetchCategories } = useCategory();
  const { fetchDepartments } = useDepartment();
  const { ideaListLoading } = useIdeaStore();

  const [filters, setFilters] = React.useState<FilterState>(defaultFilters);
  const [exportInProgress, setExportInProgress] = React.useState(false);

  const {
    setUser,
    setUsers,
    updateUserList,
    clearUser,
    staffLoading,
    setStaffLoading,
    setStaffsLoading,
  } = useUserStore();

  React.useEffect(() => {
    debouncedFetchIdeas(filters);
  }, [filters]);

  React.useEffect(() => {
    debouncedFetchIdeas();
    fetchCategories();
    fetchDepartments();
  }, []);

  React.useEffect(() => {
    getAllManagerStats();
    getContributionTrend();
  },[]);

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
        value: parseFloat(((department.ideasCount / totalIdeas) * 100).toFixed(2)),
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
      const response = await axios.get(`${API_BASE_URL}/reports/qa-manager/all`, {
        withCredentials: true,
      });
      console.log("Fetched Report",response?.data);
      if (response?.data && response?.data?.success === true) {
        setTotalIdeas(response?.data?.result?.totalIdeas);
        setReportCategories(response?.data?.result?.categories);
        setActiveDepartments(response?.data?.result?.activeDepartments);
        setIdeasWithoutComments(response?.data?.result?.ideasWithoutComments);
        setAnonymousIdeas(response?.data?.result?.anonymousIdeas);
        setPendingReviewIdeas(response?.data?.result?.pendingReviewIdeas);
        setClosureDate(response?.data?.result?.closureDate);
        setFinalClosureDate(response?.data?.result?.finalClosureDate);
        setCategoryDistribution(response?.data?.result?.categoryDistribution);
        setDepartmentDistribution(response?.data?.result?.ideasByDepartment);
        setDepartmentContribution(response?.data?.result?.contributorsByDepartment);
      }
    } catch (error) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  }

  const getContributionTrend = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/reports/qa-manager/contribution-trends/7`, 
        {
          withCredentials: true,
        });
        console.log("Fetched Contribution Trend",response?.data);
        if(response?.data && response?.data?.success === true) {
          setContributionTrend(response?.data?.result);
        }
    } catch (error) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  }


  const setFilterValue = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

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
      console.error("Download failed:", error);
      showErrorMessage(error);
    } finally {
      setExportInProgress(false);
    }
  };

  const fetchAllUsers = async () => {
    setStaffLoading(true);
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
      setStaffLoading(false);
    }
  };

  const blockUser = async (user: User) => {
    setStaffLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/user/${user?.id}/block`,
        {},

        {
          withCredentials: true,
        }
      );
      console.log("Blocked user:", response.data);
      if (response?.data.success) {
        updateUserList(String(user?.id), {
          ...user,
          isBlocked: true,
        });
        showSuccessMessage(user?.fullname + " is blocked!");
      }
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setStaffLoading(false);
    }
  };

  const unblockUser = async (user: User) => {
    setStaffLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/user/${user?.id}/unblock`,
        {},
        {
          withCredentials: true,
        }
      );
      console.log("Unblocked user:", response.data);
      if (response?.data.success) {
        updateUserList(String(user?.id), {
          ...user,
          isBlocked: false,
        });
        showSuccessMessage(user?.fullname + " is unblocked!");
      }
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setStaffLoading(false);
    }
  };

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

  React.useEffect(() => {
    fetchAllUsers();
  }, []);

  const userActions = {
    fetchAllUsers,
    blockUser,
    unblockUser,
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
    ideaListLoading,
    userActions,
  };
};
