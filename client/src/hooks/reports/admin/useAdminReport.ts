import React from "react";
import { showErrorMessage } from "../../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/apiConfig";

const useAdminReport = () => {
  const [loading, setLoading] = React.useState(false);
  const [departmentStats, setDepartmentStats] = React.useState(null);
  const [browserStats, setBrowserStats] = React.useState(null);
  const [totalStaff, setTotalStaff] = React.useState(null);
  const [totalDeps, setTotalDeps] = React.useState(null);
  const [activeTerm, setActiveTerm] = React.useState(null);
  const [depPieData, setDepPieData] = React.useState([]);
  const [browserPieData, setBrowserPieData] = React.useState([]);
  const [mostViewedLoading, setMostViewedLoading] = React.useState(false);
  const [mostViewedData, setMostViewedData] = React.useState([]);
  const getAllAdminStats = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/reports/admin/all`, {
        withCredentials: true,
      });
      console.log(response?.data);
      if (response?.data && response?.data?.success === true) {
        let browserStats =
          response?.data?.result?.browserUsageStats?.browserStats;
        let departments =
          response?.data?.result?.departmentDistribution?.departments;
        setDepartmentStats(departments);
        setTotalStaff(response?.data?.result?.summaryStats?.totalStaff);
        setTotalDeps(response?.data?.result?.summaryStats?.totalDepartments);
        setActiveTerm(
          response?.data?.result?.summaryStats?.currentAcademicYear
        );
        setBrowserStats(browserStats);
      }
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  const getMostViewedPages = async () => {
    setMostViewedLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/ideas?orderStrategy=mostViewed`,
        {
          withCredentials: true,
        }
      );
      console.log(response?.data);
      if (response?.data && response?.data?.success === true) {
        //store first 5 ideas
        const mostViewed = response?.data?.result?.ideas.slice(0, 5);
        setMostViewedData(mostViewed);
      }
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setMostViewedLoading(false);
    }
  };

  React.useEffect(() => {
    getAllAdminStats();
    getMostViewedPages();
  }, []);

  React.useEffect(() => {
    if (departmentStats && departmentStats.length > 0) {
      console.log(departmentStats);
      const transformedData = departmentStats
        .filter((dept) => dept.staffCount > 0)
        .map((dept) => ({
          id: dept.id,
          value: Number(parseFloat(dept.percentage).toFixed(2)),
          label: `${dept.name} (${dept.staffCount})`,
        }));

      setDepPieData((prev) =>
        JSON.stringify(prev) !== JSON.stringify(transformedData)
          ? transformedData
          : prev
      );
    }
    console.log("PieData", depPieData);
  }, [departmentStats]);

  React.useEffect(() => {
    if (browserStats && browserStats?.length > 0) {
      console.log(browserStats);
      const transformedData = browserStats
        .filter((bser) => bser.count > 0)
        .map((bser, index) => ({
          id: index,
          value: Number(parseFloat(bser.percentage).toFixed(2)),
          label: `${bser?.browser} (${bser?.count})`,
        }));

      setBrowserPieData((prev) =>
        JSON.stringify(prev) !== JSON.stringify(transformedData)
          ? transformedData
          : prev
      );
    }
  }, [browserStats]);

  return {
    depPieData,
    browserPieData,
    loading,
    departmentStats,
    browserStats,
    totalStaff,
    totalDeps,
    activeTerm,
    mostViewedLoading,
    mostViewedData,
  };
};

export default useAdminReport;
