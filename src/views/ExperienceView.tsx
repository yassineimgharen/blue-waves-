import Head from 'next/head';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { ManagedImage } from '../cms/ManagedImage';
import { useTranslator } from '../cms/useTranslator';
import { primaryButton, secondaryButton } from '../components/RoomCard';
import { getExperience, type ExperienceId } from '../data/experiences';
import { STAY_EXTRAS } from '../data/stayRates';
import type { Language } from '../types';

export function ExperienceView({ experienceId, language, onRequest }: { experienceId: ExperienceId; language: Language; onRequest: (id: ExperienceId) => void }) {
  const t = useTranslator(language);
  const experience = getExperience(experienceId)!;
  const extra = STAY_EXTRAS.find(item => item.id === experience.extraId)!;
  return <>
    <Head><title>{t(experience.title)} | Blue Wave Lodge</title><meta name="description" content={t(experience.description)} /></Head>
    <section className="relative isolate flex min-h-[420px] md:min-h-[520px] items-end bg-[#0b1d29] text-white overflow-hidden">
      <ManagedImage src={experience.image} alt={t(experience.imageAlt)} className="absolute inset-0 -z-20 w-full h-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071a26]/95 via-[#071a26]/30 to-[#071a26]/15" />
      <div className="max-w-[1360px] w-full mx-auto px-4 md:px-12 py-10 md:py-16">
        <Link href="/offers" className="inline-block text-sm text-white/90 underline underline-offset-4 mb-10">{t('Back to offers')}</Link>
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#cce5ff] mb-3">{t('Optional experiences')}</p>
        <h1 className="font-serif-display text-4xl sm:text-6xl max-w-3xl mb-4">{t(experience.title)}</h1>
        <p className="text-base sm:text-lg max-w-2xl text-white/90 leading-relaxed">{t(experience.summary)}</p>
      </div>
    </section>
    <section className="max-w-[1360px] mx-auto px-4 md:px-12 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-10">
          <div><h2 className="font-serif-display text-3xl mb-5">{t('More to enjoy during your stay')}</h2><p className="text-base leading-relaxed text-[#3f4850] dark:text-[#cadced]">{t(experience.description)}</p></div>
          <div className="rounded-2xl bg-[#ebf5ff] dark:bg-white/5 p-6 sm:p-8">
            <h2 className="font-serif-display text-2xl mb-6">{t(experience.detailsTitle)}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">{experience.details.map(detail => <li key={detail} className="flex items-start gap-3 text-sm"><Check aria-hidden="true" size={20} className="shrink-0 text-[#006194] dark:text-[#93ccff]" /><span>{t(detail)}</span></li>)}</ul>
          </div>
          <ManagedImage src={experience.detailImage} alt={t(experience.detailImageAlt)} loading="lazy" className="w-full aspect-[4/3] sm:aspect-[16/9] object-cover rounded-2xl" />
          <div><h2 className="font-serif-display text-2xl mb-4">{t('Good to know before you request')}</h2><p className="text-sm leading-relaxed text-[#3f4850] dark:text-[#cadced]">{t(experience.planning)}</p></div>
        </div>
        <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-36 rounded-2xl bg-white dark:bg-[#0b1d29] border border-[#bfc7d2]/20 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="font-serif-display text-2xl">{t('Plan your experience')}</h2>
          <p className="text-2xl font-bold text-[#006194] dark:text-[#93ccff]">{t(extra.price)}</p>
          <p className="text-sm leading-relaxed text-[#3f4850] dark:text-[#cadced]">{t(extra.note)}</p>
          <button type="button" className={`${primaryButton} w-full`} onClick={() => onRequest(experience.id)}>{t(experience.requestLabel)}</button>
          <p className="text-xs leading-relaxed text-[#3f4850] dark:text-[#cadced]">{t('This adds the experience to your stay request. The lodge will confirm availability and the final price before booking.')}</p>
          <div className="border-t border-[#bfc7d2]/20 pt-5"><p className="text-sm mb-4">{t('Your room is booked separately. You can also enjoy the lodge without adding an experience.')}</p><Link href="/rooms" className={`${secondaryButton} block text-center`}>{t('Explore All Accommodations')}</Link></div>
        </aside>
      </div>
    </section>
  </>;
}
