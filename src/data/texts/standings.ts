import type { FormLabels, StandingsTexts } from '@/types';

export const formLabels: FormLabels = {
  W: { letter: 'В', title: 'Победа' },
  D: { letter: 'Н', title: 'Ничья' },
  L: { letter: 'П', title: 'Поражение' },
};

export const standingsTexts: StandingsTexts = {
  columns: {
    position: { short: '#', title: 'Место' },
    team: { short: 'Команда', title: 'Команда' },
    played: { short: 'И', title: 'Игры' },
    won: { short: 'В', title: 'Победы' },
    drawn: { short: 'Н', title: 'Ничьи' },
    lost: { short: 'П', title: 'Поражения' },
    goals: { short: 'Мячи', title: 'Забито – пропущено' },
    difference: { short: '+/-', title: 'Разница мячей' },
    points: { short: 'О', title: 'Очки' },
    form: { short: 'Форма', title: 'Последние 5 матчей' },
  },
  zones: {
    leader: 'Лидер',
    playoff: 'Выход в плей-офф',
    qualification: 'Квалификация',
    relegation: 'Зона вылета',
  },
  formLabels,
};
