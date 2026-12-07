'use client';

import { Tooltip, type TooltipProps } from '@mantine/core';

export type AppTooltipProps = TooltipProps;

/**
 * Всплывающая подсказка при наведении мышкой или фокусе с клавиатуры.
 * Внутрь кладётся один элемент: кнопка, иконка, текст.
 * Пример: <AppTooltip label="Ожидаемые голы"><span>xG</span></AppTooltip>
 */
export function AppTooltip({ multiline, w, ...props }: AppTooltipProps) {
  return <Tooltip multiline={multiline} w={multiline ? (w ?? 240) : w} openDelay={150} {...props} />;
}
