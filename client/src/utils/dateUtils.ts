import { format } from 'date-fns';

const getOrdinal = (n: number): string => {
  if (n > 3 && n < 21) return 'th';
  switch (n % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
};

export const formatDate = (isoDateString: string | null | undefined): string => {
  if (!isoDateString) return 'N/A';

  try {
    const date = new Date(isoDateString);
    const day = date.getDate();
    const ordinal = getOrdinal(day);
    const monthYear = format(date, 'MMM yyyy'); // e.g., Mar 2025
    return `${day}${ordinal} ${monthYear}`;
  } catch (error) {
    console.error('Invalid date:', isoDateString);
    return 'Invalid Date';
  }
};
