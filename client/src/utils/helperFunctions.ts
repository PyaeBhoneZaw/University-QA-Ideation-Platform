const timeAgo = (date: string) => {
  const seconds = Math.floor(
    (new Date().getTime() - new Date(date).getTime()) / 1000
  );

  let interval = seconds / 31536000;
  if (interval > 1) {
    return Math.floor(interval) + " years ago";
  }
  interval = seconds / 2592000;
  if (interval > 1) {
    return Math.floor(interval) + " months ago";
  }
  interval = seconds / 86400;
  if (interval > 1) {
    return Math.floor(interval) + " days ago";
  }
  interval = seconds / 3600;
  if (interval > 1) {
    return Math.floor(interval) + " hours ago";
  }
  interval = seconds / 60;
  if (interval > 1) {
    return Math.floor(interval) + " minutes ago";
  }
  return Math.floor(seconds) + " seconds ago";
};

export default timeAgo;

export const viewNumberFormatter = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k";
  }
  return num.toString();
};

export const formatFileName = (url: string): string => {
  const maxLength: number = 30;
  const fileNameWithExt = url.split("/").pop() || "";
  const lastDotIndex = fileNameWithExt.lastIndexOf(".");

  if (lastDotIndex === -1) return fileNameWithExt; // No extension found

  const fileName = fileNameWithExt.substring(0, lastDotIndex);
  const fileExt = fileNameWithExt.substring(lastDotIndex);

  // Trim filename
  const trimmedFileName =
    fileName.length > maxLength
      ? fileName.substring(0, maxLength) + "..."
      : fileName;

  return trimmedFileName + fileExt;
};
export const formatElapsedTime = (isoTimestamp: string): string => {
  const commentTime = new Date(isoTimestamp);
  const now = new Date();

  const diffInMs = now.getTime() - commentTime.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInMinutes < 1) {
    return "Just now";
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes}min${diffInMinutes !== 1 ? "s" : ""}`;
  } else if (diffInHours < 24) {
    return `${diffInHours}hr${diffInHours !== 1 ? "s" : ""}`;
  } else if (diffInDays < 2) {
    return "1d";
  } else if (diffInDays < 7) {
    return `${diffInDays}d`;
  } else if (diffInDays < 14) {
    return "a week ago";
  } else {
    return commentTime.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
};

export const formatDateToDDMMYY = (dateInput: Date | string): string => {
  const date = new Date(dateInput);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);

  return `${day}/${month}/${year}`;
};
