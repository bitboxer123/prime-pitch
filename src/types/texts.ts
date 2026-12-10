import type { MatchStatus } from './match';
import type { FormResult } from './standing';

export type MatchCardTexts = {
  status: Record<MatchStatus, string>;
  caption: Record<Exclude<MatchStatus, 'live'>, string>;
  errorTitle: string;
  retry: string;
};

export type FormLabels = Record<FormResult, { letter: string; title: string }>;

type ColumnText = { short: string; title: string };

export type StandingsTexts = {
  columns: Record<
    'position' | 'team' | 'played' | 'won' | 'drawn' | 'lost' | 'goals' | 'difference' | 'points' | 'form',
    ColumnText
  >;
  zones: Record<'leader' | 'playoff' | 'qualification' | 'relegation', string>;
  formLabels: FormLabels;
};

export type LayoutTexts = {
  soon: string;
  openMenu: string;
  closeMenu: string;
  homeLink: string;
  profileMenu: string;
  sectionsNavigation: string;
  footer: string;
};
