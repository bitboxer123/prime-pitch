'use client';

import type { FormLabels, FormResult } from '@/types';
import classes from './FormGuide.module.css';

export type FormGuideProps = {
  results: FormResult[];
  labels: FormLabels;
};

export function FormGuide({ results, labels }: FormGuideProps) {
  return (
    <span className={classes.form}>
      {results.map((result, index) => (
        <span key={index} className={classes.item} data-result={result} title={labels[result].title}>
          {labels[result].letter}
        </span>
      ))}
    </span>
  );
}
