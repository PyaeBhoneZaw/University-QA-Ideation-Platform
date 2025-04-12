import React from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/apiConfig";
import { showErrorMessage } from "../../../utils/toastUtils";
import { set } from "date-fns";

const useCoorReport = () => {
    const [loading, setLoading] = React.useState(false);
    const [totalIdeas, setTotalIdeas] = React.useState(null); 
    const [recentIdeas, setRecentIdeas] = React.useState(null);
    const [totalStaffs, setTotalStaffs] = React.useState(null);
    const [totalComments, setTotalComments] = React.useState(null);
    const [categoryStats, setCategoryStats] = React.useState(null);
    const [categoryPieData, setCategoryPieData] = React.useState([]);
    const [staffContribution, setStaffContribution] = React.useState(null);
    const [contributeData, setContributeData] = React.useState([]);



    const getAllCoorStats = async () => {
        setLoading(true);
        try{
            const response = await axios.get(`${API_BASE_URL}/reports/qa-coordinator/all`, 
                {
                    withCredentials: true,
                }
            );
            console.log(response?.data);
            if (response?.data && response?.data?.success === true){
                console.log("Response", response);
                setTotalStaffs(response?.data?.result?.summary?.totalStaff);
                setTotalIdeas(response?.data?.result?.summary?.totalIdeas);
                setTotalComments(response?.data?.result?.summary?.totalComments);
                let categories = response?.data?.result?.summary?.categories;
                setCategoryStats(categories);
                setContributeData(response?.data?.result?.contributions);
                setRecentIdeas(response?.data?.result?.recentIdeas);
            }
            
        } catch (error) {
            showErrorMessage(error);
        } finally {
            setLoading(false);
        }
    };

    const getStaffContribution = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_BASE_URL}/reports/qa-coordinator/staff-contributions`, {
                withCredentials: true,
            }
        );
        console.log(response?.data);
            if (response?.data && response?.data?.success === true) {
                setStaffContribution(response?.data?.result?.staff);
            }
        
        } catch (error) {
            showErrorMessage(error);
        } finally {
            setLoading(false);
        }
    }

    React.useEffect(() => {
        getAllCoorStats();
        getStaffContribution();
    },[])

    React.useEffect(() => {
        if (categoryStats && categoryStats.length > 0) {
            const transformedData = categoryStats
                .map((category) => ({
                    id: category.id,
                    value: Number(parseFloat(category.percentage).toFixed(2)),
                    label: `${category.name}`,
                }));
            setCategoryPieData((prev) =>
                JSON.stringify(prev) !== JSON.stringify(transformedData)
                    ? transformedData
                    : prev
            );
        }
    },[categoryStats]);

    return {
        loading,
        totalIdeas,
        recentIdeas,
        totalStaffs,
        totalComments,
        categoryStats,
        categoryPieData,
        contributeData,
        staffContribution
    }
};

export default useCoorReport;