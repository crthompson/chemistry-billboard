export const getCurrentMonth = (): string => {
  return new Date().toLocaleString('en-US', { month: 'long' });
};

export const getCurrentYear = (): number => {
  return new Date().getFullYear();
};

export const getPreviousMonths = (count = 12): string[] => {
  const months: string[] = [];
  const date = new Date();

  for (let i = 1; i <= count; i++) {
    const d = new Date(date.getFullYear(), date.getMonth() - i, 1);
    months.push(d.toLocaleString('en-US', { month: 'long' }));
  }

  return months;
};
