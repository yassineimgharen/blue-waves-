import { SiteView } from '../../App';
import type { ExperienceId } from '../../data/experiences';

export default function ExperiencePage({ experienceId }: { experienceId: ExperienceId }) {
  return <SiteView screen="offers" experienceId={experienceId} />;
}
export { getExperienceServerSideProps as getServerSideProps } from '../../server/page-data';
