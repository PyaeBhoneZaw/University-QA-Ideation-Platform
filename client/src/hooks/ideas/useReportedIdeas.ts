import axios from "axios";
import { useState } from "react";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { API_BASE_URL } from "../../utils/apiConfig";
import { ReportedIdeaInfo } from "../../types/idea";

const useReportedIdeas = () => {
  const [reports, setReports] = useState<ReportedIdeaInfo[]>([]);
  const [reportsloading, setLoading] = useState<boolean>(false);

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

  return {
    reports,
    reportsloading,
    fetchReportedIdeas,
  };
};

export default useReportedIdeas;
