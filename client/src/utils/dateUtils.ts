export const formatdate = (isoString: string) => {
  if (isoString === null) {
    return "N/A";
  }
  const now = new Date();
  const submitted = new Date(isoString);
  const diffMs = now.getTime() - submitted.getTime();

  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);

  if (diffSeconds < 60) {
    return `${diffSeconds} second${diffSeconds === 1 ? "" : "s"} ago`;
  } else if (diffMinutes < 60) {
    return `${diffMinutes} minute${diffMinutes === 1 ? "" : "s"} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
  } else {
    const options = {
      year: "numeric" as const,
      month: "numeric" as const,
      day: "numeric" as const,
      hour: "numeric" as const,
      minute: "2-digit" as const,
      hour12: true,
    };
    return new Intl.DateTimeFormat("en-GB", options).format(submitted);
  }
};
