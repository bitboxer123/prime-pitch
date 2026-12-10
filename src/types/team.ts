export type TeamLogoPattern = 'half' | 'stripe' | 'band';

export type Team = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  foundedYear: number;
  colors: [string, string];
  logoPattern: TeamLogoPattern;
};
