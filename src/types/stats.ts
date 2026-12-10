export type StatFormat = 'number' | 'percent' | 'decimal';

export type ComparisonStat = {
  label: string;
  home: number;
  away: number;
  format?: StatFormat;
};

export type Kpi = {
  id: string;
  label: string;
  value: string;
  unit?: string;
  delta?: number;
  hint?: string;
};
