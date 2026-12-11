export function formatToLocalTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = "00";

  return `${hh}:${mm}:${ss}`;
};

export const formatTimeHHmm = (date: Date): string => {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  
  return `${hh}:${mm}`;
};
