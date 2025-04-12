// Updated useManagerReport.tsx with name-based filtering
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

export interface FilterState {
  categoryName?: string;
  departmentName?: string;
}

const defaultFilters: FilterState = {
  categoryName: "",
  departmentName: "",
};

export const useManagerReport = () => {
  const { fetchCategories } = useCategory();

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

  React.useEffect(() => {
    fetchCategories();
    fetchIdeaListings();
  }, []);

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

  // Get filtered ideas based on current filters using names instead of IDs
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

      // Filter by category name if selected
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
      console.error("Download failed:", error);
      showErrorMessage(error);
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
    filters,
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
  };
};
