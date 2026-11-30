import Link from 'next/link';
import { ManagedImage } from '../cms/ManagedImage';
import { useTranslator } from '../cms/useTranslator';
import { EXPERIENCES } from '../data/experiences';
import type { Language } from '../types';

export function ExperienceOffers({ language }: { language: Language }) {
  const t = useTranslator(language);
  return <section id="experience-offers" className="w-full py-16 md:py-20 scroll-mt-32">
    <div className="max-w-[1360px] mx-auto px-4 md:px-12">
      <div className="max-w-2xl mb-8 md:mb-12">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#006194] dark:text-[#93ccff] mb-3">{t('Optional experiences')}</p>
        <h2 className="font-serif-display text-3xl sm:text-5xl mb-4">{t('Make your stay your own.')}</h2>
        <p className="text-sm sm:text-base text-[#3f4850] dark:text-[#cadced] leading-relaxed">{t('Settle into your room, then choose a little ocean time or a moment to unwind. Surf and yoga are optional additions to your accommodation.')}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EXPERIENCES.map(experience => <Link key={experience.id} href={`/offers/${experience.id}`} aria-label={t(experience.learnLabel)} className="group relative isolate flex min-h-[360px] sm:min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0b1d29] p-6 sm:p-8 text-white shadow-sm focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#006194]">
          <ManagedImage src={experience.image} alt={t(experience.imageAlt)} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071a26]/95 via-[#071a26]/40 to-[#071a26]/10" />
          <h3 className="font-serif-display text-3xl sm:text-4xl mb-3">{t(experience.title)}</h3>
          <p className="max-w-md text-sm sm:text-base text-white/90 leading-relaxed mb-6">{t(experience.summary)}</p>
          <span className="self-start rounded-lg border border-white/70 px-5 py-2.5 text-sm font-semibold group-hover:bg-white group-hover:text-[#0b1d29] group-focus-visible:bg-white group-focus-visible:text-[#0b1d29] transition-colors">{t('Learn more')}</span>
        </Link>)}
      </div>
    </div>
  </section>;
}
