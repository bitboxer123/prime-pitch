'use client';

import type { FormResult } from '@/data/mock';
import classes from './sport.module.css';

const labels: Record<FormResult, { letter: string; title: string }> = {
  W: { letter: 'В', title: 'Победа' },
  D: { letter: 'Н', title: 'Ничья' },
  L: { letter: 'П', title: 'Поражение' },
};

/** Форма команды: результаты последних матчей (В — победа, Н — ничья, П — поражение). */
export function FormGuide({ results }: { results: FormResult[] }) {
  return (
    <span className={classes.form} aria-label="Последние матчи">
      {results.map((result, index) => (
        <span key={index} className={classes.formItem} data-result={result} title={labels[result].title}>
          {labels[result].letter}
        </span>
      ))}
    </span>
  );
}
