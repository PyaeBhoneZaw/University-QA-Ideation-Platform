import React from "react";

import axios from "axios";
import { useIdeas } from "../../ideas/useIdeas";
import { useIdeaStore } from "../../../stores/useIdeaStore";
import { API_BASE_URL } from "../../../utils/apiConfig";
import { showErrorMessage } from "../../../utils/toastUtils";
import { useCategory } from "../../categories/useCategory";
import useAdmin from "../../useAdmin";
import { useDepartment } from "../../departments/useDepartment";

export const useManagerReport = () => {
  interface SortFilter {
    categoryIds?: string;
    departmentId?: number;
  }

  const { debouncedFetchIdeas } = useIdeas();
  const { fetchCategories } = useCategory();
  const { fetchDepartments } = useDepartment();
  const { idealist, ideaListLoading } = useIdeaStore();
  const [filters, setFilters] = React.useState<SortFilter>(null);
  const [exportInProgress, setExportInProgress] = React.useState(false);

  React.useEffect(() => {
    debouncedFetchIdeas(filters);
  }, [filters]);

  React.useEffect(() => {
    debouncedFetchIdeas();
    fetchCategories();
    fetchDepartments();
  }, []);

  const exportIdeas = async () => {
    setExportInProgress(true);
    try {
      const response = await axios.get(API_BASE_URL + "/ideas/download", {
        withCredentials: true,
      });
      console.log(response.data);
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setExportInProgress(false);
    }
  };

  return { exportIdeas, exportInProgress };
};
