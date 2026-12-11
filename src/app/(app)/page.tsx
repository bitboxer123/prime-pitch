'use client';

import { useMemo, useState } from 'react';
import { Container } from '@mantine/core';
import { useSession } from '@/components/auth';
import { routes } from '@/config';
import { commonTexts, dashboardTexts, matchCardTexts, standingsTexts } from '@/data/texts';
import { useDashboardData } from '@/hooks';
import {
  countMatchesByCompetition,
  filterMatchesByCompetitions,
  getCurrentSeasonOf,
  getDatabaseCounts,
  getLeagueSeasons,
  getRecentResults,
  getSeasonStandings,
  getUpcomingMatches,
  matchIncludesTeam,
  toMatchView,
} from '@/lib';
import { emptyDashboardData } from '@/lib/api';
import type { DemoMode } from '@/types';
import {
  CompetitionsPanel,
  DashboardFilters,
  DashboardHeader,
  KpiGrid,
  RecentResultsPanel,
  StandingsPanel,
  UpcomingMatchesPanel,
  type KpiItem,
  type PanelEmptyProps,
} from './_dashboard';
import classes from './_dashboard/dashboard.module.css';

const UPCOMING_LIMIT = 4;
const RESULTS_LIMIT = 5;
const STANDINGS_ROWS = 8;
const COMPETITIONS_ROWS = 2;
const texts = dashboardTexts;

export default function HomePage() {
  const user = useSession();
  const importHref = user?.role === 'admin' ? routes.import : undefined;
  const [demoMode, setDemoMode] = useState<DemoMode>('normal');
  const [query, setQuery] = useState('');
  const [competitionIds, setCompetitionIds] = useState<string[]>([]);
  const [selectedSeasonId, setSelectedSeasonId] = useState<string | null>(null);

  const { status, data, reload } = useDashboardData(demoMode);
  const loading = status === 'loading';
  const source = data ?? emptyDashboardData;

  const counts = getDatabaseCounts(source);
  const isError = status === 'error';
  const filtersActive = query.trim() !== '' || competitionIds.length > 0;

  const resetFilters = () => {
    setQuery('');
    setCompetitionIds([]);
  };

  const kpiItems: KpiItem[] = [
    { key: 'matches', ...texts.kpi.matches, value: isError ? '—' : counts.matches, icon: 'ball', href: routes.matches },
    { key: 'teams', ...texts.kpi.teams, value: isError ? '—' : counts.teams, icon: 'shield', href: routes.teams },
    {
      key: 'competitions',
      ...texts.kpi.competitions,
      value: isError ? '—' : counts.competitions,
      icon: 'trophy',
      href: routes.competitions,
    },
    { key: 'seasons', ...texts.kpi.seasons, value: isError ? '—' : counts.seasons, icon: 'calendar' },
  ];

  const competitionOptions = source.competitions.map((competition) => ({
    value: competition.id,
    label: competition.name,
    count: countMatchesByCompetition(source.matches, source.seasons, competition.id),
  }));

  const { upcoming, results } = useMemo(() => {
    const filtered = filterMatchesByCompetitions(source.matches, source.seasons, competitionIds);
    const byTeam = (list: typeof filtered) => list.map(toMatchView).filter((match) => matchIncludesTeam(match, query));
    return {
      upcoming: byTeam(getUpcomingMatches(filtered)).slice(0, UPCOMING_LIMIT),
      results: byTeam(getRecentResults(filtered)).slice(0, RESULTS_LIMIT),
    };
  }, [source, competitionIds, query]);

  const leagueSeasons = getLeagueSeasons(source.seasons, source.competitions);
  const seasonOptions = leagueSeasons.map((season) => ({ value: season.id, label: season.name }));
  const currentLeagueSeason = leagueSeasons.find((season) => season.isCurrent);
  const seasonId = selectedSeasonId ?? currentLeagueSeason?.id ?? null;
  const standingRows = seasonId ? getSeasonStandings(source.standings, seasonId) : [];
  const leagueName = source.competitions.find((item) => item.type === 'league')?.name;

  const competitionRows = source.competitions.map((competition) => ({
    id: competition.id,
    name: competition.name,
    type: competition.type,
    currentSeason: getCurrentSeasonOf(source.seasons, competition)?.name,
    matchesCount: countMatchesByCompetition(source.matches, source.seasons, competition.id),
  }));

  const errorState: PanelEmptyProps = {
    icon: 'alert',
    title: texts.error.title,
    description: texts.error.description,
    action: { label: texts.error.retry, onClick: reload },
  };

  const matchesStateFor = (block: 'upcoming' | 'results', list: unknown[]): PanelEmptyProps | undefined => {
    if (isError) return errorState;
    if (list.length > 0) return undefined;
    if (source.matches.length === 0) {
      return {
        icon: 'calendar',
        title: texts[block].emptyTitle,
        description: texts[block].emptyDescription,
        action: importHref ? { label: texts.importData, href: importHref } : undefined,
      };
    }
    if (filtersActive) {
      return {
        icon: 'search',
        title: texts.filteredEmpty.title,
        description: texts.filteredEmpty.description,
        action: { label: texts.filters.reset, onClick: resetFilters },
      };
    }
    return { icon: 'calendar', title: texts[block].emptyTitle, description: texts[block].emptyDescription };
  };

  let standingsState: PanelEmptyProps | undefined;
  if (isError) standingsState = errorState;
  else if (standingRows.length === 0) {
    standingsState = {
      icon: 'trophy',
      title: texts.standings.emptyTitle,
      description: texts.standings.emptyDescription,
    };
  }

  return (
    <Container size="xl" py="xl">
      <div className={classes.page}>
        <DashboardHeader texts={texts} importHref={importHref} loading={loading} onRefresh={reload} />

        <DashboardFilters
          texts={texts.filters}
          demoModes={texts.demoModes}
          clearLabel={commonTexts.search.clear}
          query={query}
          onQueryChange={setQuery}
          competitionOptions={competitionOptions}
          competitionIds={competitionIds}
          onCompetitionsChange={setCompetitionIds}
          demoMode={demoMode}
          onDemoModeChange={setDemoMode}
          disabled={status !== 'success'}
          loading={loading}
        />

        <KpiGrid items={kpiItems} loading={loading} />

        <div className={classes.grid}>
          <div className={classes.column}>
            <UpcomingMatchesPanel
              texts={texts.upcoming}
              cardTexts={matchCardTexts}
              matches={upcoming}
              loading={loading}
              limit={UPCOMING_LIMIT}
              allHref={routes.matches}
              state={matchesStateFor('upcoming', upcoming)}
            />
            <RecentResultsPanel
              texts={texts.results}
              finishedCaption={matchCardTexts.caption.finished}
              matches={results}
              loading={loading}
              limit={RESULTS_LIMIT}
              allHref={routes.matches}
              state={matchesStateFor('results', results)}
            />
          </div>

          <div className={classes.column}>
            <StandingsPanel
              texts={texts.standings}
              tableTexts={standingsTexts}
              subtitle={leagueName}
              rows={standingRows}
              loading={loading}
              rowsCount={STANDINGS_ROWS}
              seasonOptions={seasonOptions}
              seasonId={seasonId}
              onSeasonChange={setSelectedSeasonId}
              moreHref={routes.competitions}
              state={standingsState}
            />
            <CompetitionsPanel
              texts={texts.competitions}
              tableTexts={commonTexts.table}
              rows={competitionRows}
              loading={loading}
              error={isError ? texts.error.description : undefined}
              rowsCount={COMPETITIONS_ROWS}
              allHref={routes.competitions}
            />
          </div>
        </div>
      </div>
    </Container>
  );
}
