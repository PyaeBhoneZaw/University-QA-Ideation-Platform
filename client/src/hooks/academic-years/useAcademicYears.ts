import axios from "axios";
import React, { useState, useCallback } from "react";
import { API_BASE_URL } from "../../utils/apiConfig";
import { AcademicTerm, AcademicTermUpdate } from "../../types/academic-term";
import { showErrorMessage } from "../../utils/toastUtils";

const useAcademicYears = () => {
  const [terms, setTerms] = useState<AcademicTerm[]>([]);
  const [loading, setLoading] = useState(false);

  const [recentFinalDate, setRecentFinalDate] = useState<string | null>("");
  const [freshStartDate, setFreshStartDate] = useState<string | null>("");

  const refreshAcademicYears = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/academic-years/`, {
        withCredentials: true,
      });
      if (response.data.success) {
        setRecentFinalDate(response.data?.result[1]?.finalDate);
        setFreshStartDate(response.data?.result[0]?.startDate);
        const formattedTerms = response.data.result.map((term: any) => ({
          ...term,
          startDate: new Date(term.startDate),
          closureDate: new Date(term.closureDate),
          finalDate: new Date(term.finalDate),
        }));
        setTerms((prevTerms) => {
          const isSameData =
            JSON.stringify(prevTerms) === JSON.stringify(formattedTerms);
          return isSameData ? prevTerms : formattedTerms;
        });
        return formattedTerms;
      }
    } catch (error: any) {
      showErrorMessage(error);
      console.error("Error fetching academic years:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const createAcademicYear = async (data: Omit<AcademicTermUpdate, "id">) => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${API_BASE_URL}/academic-years/`,
        data,
        { withCredentials: true }
      );
      await refreshAcademicYears();
      return response.data;
    } catch (error) {
      showErrorMessage(error);
      console.error("Error creating academic year:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateAcademicYear = async (
    id: number,
    data: Partial<AcademicTermUpdate>
  ) => {
    console.log("Updating academic year with data:", data);
    try {
      setLoading(true);
      const response = await axios.put(
        `${API_BASE_URL}/academic-years/${id}`,
        data,
        { withCredentials: true }
      );
      await refreshAcademicYears();
      return response.data;
    } catch (error) {
      showErrorMessage(error);
      console.error("Error updating academic year:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    recentFinalDate,
    freshStartDate,
    terms,
    loading,
    refreshAcademicYears,
    createAcademicYear,
    updateAcademicYear,
  };
};

export default useAcademicYears;
