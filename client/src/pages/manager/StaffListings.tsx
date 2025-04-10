import React from "react";
import { useUserStore } from "../../stores/useUserStore";
import { useDepartmentStore } from "../../stores/useDepartmentsStore";
import { useEffect } from "react";
import StaffTable from "../common/StaffTable";
import { useDepartment } from "../../hooks/departments/useDepartment";
import { useAuthStore } from "../../stores/useAuthStore";
import { useManagerReport } from "../../hooks/reports/manager/useManagerReport";
import { useCoordinatorReport } from "../../hooks/reports/coordinator/useCoordinatorReport";

const StaffListings: React.FC = () => {
  const { user } = useAuthStore();
  const { users, staffsLoading } = useUserStore();
  const { departments } = useDepartmentStore();
  const { fetchDepartments } = useDepartment();
  const { userActions } = useManagerReport();
  const { fetchAllUsers } = userActions;
  const { fetchDepartmentStaff } = useCoordinatorReport();

  const isManager = user?.role === "QA_MANAGER";

  useEffect(() => {
    if (isManager) {
      fetchDepartments();
      fetchAllUsers();
    } else {
      fetchDepartmentStaff();
    }
  }, []);

  return (
    <StaffTable
      users={users}
      departments={departments}
      isLoading={staffsLoading}
      isActionLoading={false}
      title={"Staff Listings"}
      onBlockUser={userActions?.blockUser}
      onUnblockUser={userActions?.unblockUser}
      onDisableUser={userActions?.disableUser}
      onEnableUser={userActions?.enableUser}
    />
  );
};

export default StaffListings;
