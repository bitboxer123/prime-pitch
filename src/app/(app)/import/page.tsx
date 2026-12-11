import { requireRole } from '@/lib/auth/session';
import { SectionPlaceholder } from '@/components/layout';
import { layoutTexts, sectionCommonTexts, sectionTexts } from '@/data/texts';

export default async function Page() {
  await requireRole(['admin']);
  return <SectionPlaceholder {...sectionTexts.import} {...sectionCommonTexts} soonLabel={layoutTexts.soon} />;
}
