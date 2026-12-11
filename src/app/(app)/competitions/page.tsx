import { SectionPlaceholder } from '@/components/layout';
import { layoutTexts, sectionCommonTexts, sectionTexts } from '@/data/texts';

export default function Page() {
  return <SectionPlaceholder {...sectionTexts.competitions} {...sectionCommonTexts} soonLabel={layoutTexts.soon} />;
}
