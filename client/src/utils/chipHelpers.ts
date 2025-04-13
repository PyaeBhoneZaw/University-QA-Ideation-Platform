export const getIdeaEngagementColorVariant = (
  rate: number
): "error" | "warning" | "info" | "success" => {
  if (rate < 2.0) return "error";
  if (rate < 5.0) return "warning";
  if (rate < 7.5) return "info";
  return "success";
};

export const getDepEngagementColor = (
  rate: number
): "error" | "warning" | "info" | "success" => {
  if (rate < 2) return "error";
  if (rate < 5) return "warning";
  if (rate < 10) return "info";
  return "success";
};

export const getStaffEngagementColor = (
  rate: number
): "error" | "warning" | "info" | "success" => {
  if (rate < 5) return "error";
  if (rate < 15) return "warning";
  if (rate < 30) return "info";
  return "success";
};
