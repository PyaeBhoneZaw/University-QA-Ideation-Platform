import React from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/apiConfig";
import { showErrorMessage } from "../../../utils/toastUtils";
import useAcademicYears from "../../academic-years/useAcademicYears";

interface StaffContribution {
  staffId: number;
  name: string;
  email: string;
  ideaCount: number;
  commentCount: number;
  contributionPercentage: number;
  lastLogin?: string;
}

interface AcademicYearContribution {
  academicYear: string;
  startDate: string;
  closureDate: string;
  staffContributions: StaffContribution[];
}

const useCoorReport = () => {
  const [loading, setLoading] = React.useState(false);
  const [totalIdeas, setTotalIdeas] = React.useState<number | null>(null);
  const [recentIdeas, setRecentIdeas] = React.useState<any[] | null>(null);
  const [totalStaffs, setTotalStaffs] = React.useState<number | null>(null);
  const [totalComments, setTotalComments] = React.useState<number | null>(null);
  const [categoryStats, setCategoryStats] = React.useState<any[] | null>(null);
  const [categoryPieData, setCategoryPieData] = React.useState<any[]>([]);
  const [staffContributions, setStaffContributions] = React.useState<AcademicYearContribution[] | null>(null);
  const [contributeData, setContributeData] = React.useState<any[]>([]);

  const { refreshAcademicYears } = useAcademicYears();

  const getAllCoorStats = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/reports/qa-coordinator/all`,
        { withCredentials: true }
      );
      
      if (response?.data?.success) {
        const data = response.data.result;
        setTotalStaffs(data?.summary?.totalStaff || 0);
        setTotalIdeas(data?.summary?.totalIdeas || 0);
        setTotalComments(data?.summary?.totalComments || 0);
        setCategoryStats(data?.summary?.categories || []);
        setContributeData(data?.contributions || []);
        setRecentIdeas(data?.recentIdeas || []);
      }
    } catch (error) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  const getActiveAcademicYearId = async () => {
    const years = await refreshAcademicYears();
    const activeYear = years.find(year => year.isActive);
    return activeYear?.id;
  };

  const getStaffContributions = async (academicYearId?: number) => {
    setLoading(true);
    try {
      const yearId = academicYearId || (await getActiveAcademicYearId());
      if (!yearId) return;

      const response = await axios.get(
        `${API_BASE_URL}/reports/qa-coordinator/staff-contributions?academicYearId=${yearId}`,
        { withCredentials: true }
      );

      if (response?.data?.success) {
        setStaffContributions(response.data.result);
      }
    } catch (error) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    getAllCoorStats();
    getStaffContributions();
  }, []);

  React.useEffect(() => {
    if (categoryStats?.length) {
      const transformedData = categoryStats.map((category) => ({
        id: category.id,
        value: Number(parseFloat(category.percentage).toFixed(2)),
        label: category.name,
      }));
      setCategoryPieData(transformedData);
    }
  }, [categoryStats]);

  return {
    loading,
    totalIdeas,
    recentIdeas,
    totalStaffs,
    totalComments,
    categoryStats,
    categoryPieData,
    contributeData,
    staffContributions,
    getStaffContributions,
    refreshStaffContributions: getStaffContributions
  };
};

export default useCoorReport;