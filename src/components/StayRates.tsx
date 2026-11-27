import React from 'react';
import type { Language } from '../types';
import { useTranslator } from '../cms/useTranslator';
import { ACCOMMODATION_OVERVIEW, RATE_NOTICE, STAY_EXTRAS, STAY_PLANS } from '../data/stayRates';
import { primaryButton } from './RoomCard';

export function StayRates({ language, onRequest }: { language: Language; onRequest: () => void }) {
  const t = useTranslator(language);
  return <section id="stay-rates" className="w-full py-20 scroll-mt-32 bg-[#ebf5ff] dark:bg-[#071a26]/60">
    <div className="max-w-[1360px] mx-auto px-4 md:px-12 space-y-10">
      <div><h2 className="font-serif-display text-3xl sm:text-5xl mb-4">{t('Accommodation — Blue Wave Lodge')}</h2><ul className="space-y-3 text-sm text-[#3f4850] dark:text-[#cadced]">{ACCOMMODATION_OVERVIEW.map(text => <li key={text}>{t(text)}</li>)}</ul></div>
      <div><h2 className="font-serif-display text-3xl mb-3">{t('Rates & Packages')}</h2><p className="text-sm mb-6">{t('Per person / night')}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{STAY_PLANS.map(plan => <article key={plan.id} className="bg-white dark:bg-[#0b1d29] rounded-2xl p-6 shadow-sm border border-[#bfc7d2]/20 space-y-4">
          <h3 className="font-serif-display text-2xl">{t(plan.label)}</h3><dl className="space-y-3"><div><dt className="text-sm">{t('Low Season')}</dt><dd className="font-bold text-xl text-[#006194] dark:text-[#93ccff]">{t(plan.low)}</dd></div><div><dt className="text-sm">{t('High Surf Season (Oct – Apr)')}</dt><dd className="font-bold text-xl text-[#006194] dark:text-[#93ccff]">{t(plan.high)}</dd></div></dl><p className="text-sm">{t(plan.includes)}</p>
        </article>)}</div><p className="text-xs mt-5 text-[#3f4850] dark:text-[#cadced]">{t(RATE_NOTICE)} {t('Low-season dates to be confirmed.')}</p>
      </div>
      <div><h2 className="font-serif-display text-3xl mb-6">{t('Add-ons & Extras')}</h2><div className="grid grid-cols-1 sm:grid-cols-2 gap-6">{STAY_EXTRAS.map(extra => <article key={extra.id} className="bg-white dark:bg-[#0b1d29] rounded-2xl p-6 border border-[#bfc7d2]/20"><h3 className="font-serif-display text-xl">{t(extra.label)}</h3><p className="font-bold text-[#006194] dark:text-[#93ccff] my-3">{t(extra.price)}</p><p className="text-sm">{t(extra.note)}</p></article>)}</div></div>
      <div className="max-w-2xl"><h2 className="font-serif-display text-2xl mb-3">{t('Individual & Group Bookings')}</h2><p className="text-sm mb-6">{t('Traveling solo, as a couple or with a group? Send your dates, guest count, preferred package and extras. We will confirm availability and your reservation.')}</p><button className={primaryButton} onClick={onRequest}>{t('Request a stay')}</button></div>
    </div>
  </section>;
}
