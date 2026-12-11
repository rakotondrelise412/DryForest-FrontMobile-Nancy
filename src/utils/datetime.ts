import { formatDateToFrench } from "./date";
import { formatTimeHHmm } from "./time";

export function formatToLocalDateTime(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
};

export function formatDateTimeToFrench(date: Date): string {
  const dateFrench = formatDateToFrench(date);
  const time = formatTimeHHmm(date);

  return `${dateFrench} à ${time}`;
};

export function formatDatabaseDateTimeToFrench(dateTimeString: string): string {
  try {
    const date = new Date(dateTimeString);
    
    if (isNaN(date.getTime())) {
      return "Date invalide";
    }
    
    return formatDateTimeToFrench(date);
  } catch (error) {
    console.error('Erreur formatage date:', error);
    return "Date invalide";
  }
};