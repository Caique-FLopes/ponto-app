export const cpfApplyMask = (value: string): string => {
  return value
    .slice(0, 14)
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
};

export const removeSpecialCharsMask = (value: string): string => {
  return value.replace(/[^a-zA-Z0-9 ]/g, '');
};
