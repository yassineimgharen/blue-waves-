import type { GetServerSidePropsContext } from 'next';
import { getStore, loadSite, publicSite } from '../../server/database.mjs';
import { getExperience } from '../data/experiences';
export async function getServerSideProps({ res }: GetServerSidePropsContext) {
  res.setHeader('Cache-Control', 'private, no-store');
  const initialSite = publicSite(await loadSite(await getStore()));
  return { props: { initialSite } };
}
export async function getRoomServerSideProps(context: GetServerSidePropsContext) {
  const result = await getServerSideProps(context);
  const roomId = context.params?.id;
  if (typeof roomId !== 'string' || !result.props.initialSite.rooms.some(room => room.id === roomId)) return { notFound: true };
  return { props: { ...result.props, roomId } };
}
export async function getExperienceServerSideProps(context: GetServerSidePropsContext) {
  const experienceId = context.params?.experience;
  if (typeof experienceId !== 'string' || !getExperience(experienceId)) return { notFound: true };
  const result = await getServerSideProps(context);
  return { props: { ...result.props, experienceId } };
}
