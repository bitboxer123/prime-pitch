'use client';

import Link from 'next/link';
import { SimpleGrid } from '@mantine/core';
import { StatBlock } from '@/components/sport';
import { Icon, type IconName } from '@/components/ui';
import classes from './dashboard.module.css';

export type KpiItem = {
  key: string;
  label: string;
  hint: string;
  value: number | string;
  icon: IconName;
  href?: string;
};

type KpiGridProps = {
  items: KpiItem[];
  loading: boolean;
};

export function KpiGrid({ items, loading }: KpiGridProps) {
  return (
    <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="md">
      {items.map((item) => {
        const block = (
          <StatBlock
            label={item.label}
            value={item.value}
            hint={item.hint}
            icon={<Icon name={item.icon} size={18} />}
            loading={loading}
          />
        );
        return item.href ? (
          <Link key={item.key} href={item.href} className={classes.kpiLink}>
            {block}
          </Link>
        ) : (
          <div key={item.key}>{block}</div>
        );
      })}
    </SimpleGrid>
  );
}
