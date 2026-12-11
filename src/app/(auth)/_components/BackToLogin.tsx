import Link from 'next/link';
import { routes } from '@/config';
import { authCommonTexts } from '@/data/texts';

export function BackToLogin() {
  return <Link href={routes.login}>{authCommonTexts.backToLogin}</Link>;
}
