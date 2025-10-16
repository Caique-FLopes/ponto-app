export const formatDate = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString();
  return `${day}/${month}/${year}`;
};

export const formatDateMissing = (date: Date): string => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString();
  return `${year}-${month}-${day}`;
};

export const formatMonthYear = (date: Date): string => {
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString();
  return `${month}/${year}`;
};

export const formatDateUTC = (date: Date): string => {
  const utcDate = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  return utcDate.toISOString();
};

export const formatHour = (newTime: string, date: string): string => {
  const [day, month, year] = date.split('/').map(Number);
  let parsedDate = new Date(Date.UTC(year, month - 1, day));
  const [hours, minutes] = newTime.split(':').map(Number);
  parsedDate.setUTCHours(hours, minutes, 0, 0);
  return parsedDate.toISOString();
};

export const formatTime = (isoDate: string): string => {
  const date = new Date(isoDate);

  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  });
};

