import axios from "axios";
import { useState } from "react";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { API_BASE_URL } from "../../utils/apiConfig";
import { ReportedIdeaInfo } from "../../types/idea";

const useReportedIdeas = () => {
  const [reports, setReports] = useState<ReportedIdeaInfo[]>([]);
  const [reportsloading, setLoading] = useState<boolean>(false);
  const [updating, setUpdating] = useState<boolean>(false);

  const fetchReportedIdeas = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/reported-ideas`, {
        withCredentials: true,
      });
      if (response?.data?.success) {
        setReports(response.data.result);
      } else {
        showErrorMessage("Failed to fetch reported ideas");
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  const updateReportedIdeaStatus = async (id: string, status: string) => {
    setUpdating(true);
    try {
      const response = await axios.put(
        `${API_BASE_URL}/reported-ideas/${id}/status`,
        { status },
        { withCredentials: true }
      );

      if (response?.data?.success) {
        showSuccessMessage("Status updated successfully");
        await fetchReportedIdeas();
      } else {
        showErrorMessage("Failed to update status");
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setUpdating(false);
    }
  };

  return {
    reports,
    reportsloading,
    updating,
    fetchReportedIdeas,
    updateReportedIdeaStatus,
  };
};

export default useReportedIdeas;
