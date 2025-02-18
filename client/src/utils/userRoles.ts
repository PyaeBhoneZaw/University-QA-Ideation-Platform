export const getUserRole = (role: string) => {
  switch (role) {
    case "ADMIN":
      return "Admin";
    case "QA_MANAGER":
      return "QA Manager";
    case "QA_COOR":
      return "QA Coordinator";
    case "STAFF":
      return "Staff";
    default:
      return "";
  }
};
