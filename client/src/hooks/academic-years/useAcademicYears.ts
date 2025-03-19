import axios from "axios";
import { useState } from "react";
import { showErrorMessage } from "../../utils/toastUtils";
import { API_BASE_URL } from "../../utils/apiConfig";
import { AcademicTerm, AcademicTermRequest } from "../../types/academic-term";

const useAcademicYears = () => {
  const [terms, setTerms] = useState<AcademicTerm[]>([]);
  const [loading, setLoading] = useState(false);

  const refreshAcademicYears = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/academic-years`, {
        withCredentials: true,
      });

      if (response.data.success) {
        const formattedTerms = response.data.result.map((term: any) => ({
          ...term,
          startDate: new Date(term.startDate),
          closureDate: new Date(term.closureDate),
          finalDate: new Date(term.finalDate),
        }));
        setTerms(formattedTerms);
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  const createAcademicYear = async (termData: AcademicTermRequest) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/academic-years`,
        termData,
        { withCredentials: true }
      );

      if (response.data.success) {
        console.log(
          "New term created:",
          termData.academicYear,
          termData.startDate,
          termData.closureDate,
          termData.finalDate
        );
        await refreshAcademicYears();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  const updateAcademicYear = async (
    id: number,
    termData: Pick<AcademicTermRequest, "closureDate">
  ) => {
    setLoading(true);
    try {
      const response = await axios.put(
        `${API_BASE_URL}/academic-years/${id}/closure-date`,
        termData,
        { withCredentials: true }
      );

      if (response.data.success) {
        console.log("Term updated:", id, termData.closureDate);
        await refreshAcademicYears();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    terms,
    loading,
    refreshAcademicYears,
    createAcademicYear,
    updateAcademicYear,
  };
};

export default useAcademicYears;
