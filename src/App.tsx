import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SITE_CONTENT, Language } from './data/content';
import { HeroZoom, Marquee, ScrollBar, ScrubText } from './components/Motion';

const EMAIL = 'blackfinorca@gmail.com';
const C = SITE_CONTENT;

const Reveal = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
  >
    {children}
  </motion.div>
);

const Heading = ({ id, children, count }: { id: string; children: React.ReactNode; count?: string }) => (
  <div id={id} className="scroll-mt-16 px-5 md:px-8 pt-32 pb-6 flex items-baseline justify-between">
    <h2 className="text-4xl md:text-5xl font-light">{children}</h2>
    {count && <span className="text-xs">{count}</span>}
  </div>
);

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = (b: { en: string; ja: string }) => b[lang];
  const tt = (en: string, ja: string) => (lang === 'ja' ? ja : en);
  const mail = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

  const reports = C.offers.filter((o) => o.kind === 'report');
  const services = C.offers.filter((o) => o.kind === 'service');

  const renderOffers = (list: typeof C.offers, startAt: number) =>
    list.map((o, i) => (
      <Reveal key={o.id}>
        <div className="dots grid md:grid-cols-[6rem_1.2fr_1fr_12rem] gap-x-8 gap-y-4 px-5 md:px-8 py-10">
          <span className="text-xs pt-2">{String(startAt + i).padStart(2, '0')}</span>
          <div>
            <h3 className="text-2xl md:text-3xl font-light tracking-[-0.03em]">{t(o.title)}</h3>
            <p className="mt-3 text-sm max-w-md">{t(o.description)}</p>
          </div>
          <p className="text-xl md:text-2xl font-light tracking-[-0.03em] md:pt-1">{t(o.figure)}</p>
          <a
            className="lnk text-xl md:text-right"
            href={mail(`${o.kind === 'report' ? 'Order' : 'Enquiry'}: ${o.title.en}`)}
          >
            ↘ {o.kind === 'report' ? tt('Order', '注文する') : tt('Enquire', '問い合わせる')}
          </a>
        </div>
      </Reveal>
    ));

  return (
    <div className="min-h-screen text-[15px] leading-snug">
      <ScrollBar />
      {/* top bar */}
      <header className="fixed top-0 inset-x-0 z-20 grid grid-cols-3 items-center px-5 md:px-8 h-14 text-xs bg-paper/80 backdrop-blur">
        <a href="#top" className="tracking-[0.4em] font-medium text-sm">bfo/</a>
        <a href="#contact" className="lnk justify-self-center">{tt('CONTACT', 'お問い合わせ')}</a>
        <button
          onClick={() => setLang(lang === 'en' ? 'ja' : 'en')}
          className="justify-self-end cursor-pointer uppercase"
          aria-label="Switch language"
        >
          {lang === 'en' ? 'EN / 日本語' : '日本語 / EN'}
        </button>
      </header>

      <main>
        {/* hero */}
        <section id="top" className="relative min-h-screen px-5 md:px-8 flex flex-col justify-end pb-24 pt-24">
          <HeroZoom>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
              className="font-light leading-[0.85] tracking-[-0.06em] text-[clamp(5rem,26vw,24rem)] -ml-[0.04em]"
            >
              {t(C.headline.word)}
            </motion.h1>
          </HeroZoom>
          <div className="rule mt-2" />
          <p className="text-4xl md:text-5xl font-light mt-3">{t(C.headline.sub)}</p>
          <p className="text-xs mt-8 max-w-xs">{t(C.headline.descriptor)}</p>
        </section>

        {/* intro */}
        <section className="px-5 md:px-8 py-32 grid md:grid-cols-2 gap-16 items-end">
          <p className="text-xs leading-relaxed max-w-[16rem]">
            BFO Consulting
            <br />
            {tt('Kyoto · independent machiya owners', '京都 · 町家オーナーのために')}
          </p>
          <ScrubText text={t(C.intro)} className="text-2xl md:text-4xl md:text-right leading-tight tracking-[-0.03em]" />
        </section>

        {/* index */}
        <nav className="px-5 md:px-8 pb-32 grid grid-cols-3 md:ml-[33%] md:w-[67%] gap-4 text-2xl md:text-4xl font-light">
          {[
            ['#numbers', tt('In\nnumbers', '数字で\n見る')],
            ['#reports', tt('Reports\n(4)', 'レポート\n(4)')],
            ['#services', tt('Services\n(4)', 'サービス\n(4)')],
          ].map(([href, label]) => (
            <a key={href} href={href} className="flex gap-3 group">
              <span className="text-base mt-1 transition-transform group-hover:translate-x-1 group-hover:translate-y-1">↘</span>
              <span className="whitespace-pre-line">{label}</span>
            </a>
          ))}
        </nav>

        <Marquee text={tt('628,864 reviews', '628,864件のレビュー')} />

        {/* numbers */}
        <Heading id="numbers">{tt('In numbers', '数字で見る')}</Heading>
        <div className="rule">
          {C.stats.map((s) => (
            <Reveal key={s.stat}>
              <div className="dots grid md:grid-cols-[24rem_1fr_1.2fr] gap-x-8 gap-y-2 px-5 md:px-8 py-8">
                <span className="text-4xl md:text-6xl font-light tracking-[-0.05em] leading-none">{s.stat}</span>
                <span className="text-xs md:pt-2">{t(s.label)}</span>
                <span className="md:text-lg">{t(s.detail)}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* findings */}
        <section className="px-5 md:px-8 pt-32 grid md:grid-cols-2 gap-12">
          {C.findings.map((f, i) => (
            <Reveal key={i}>
              <p className="text-xs mb-4">{String(i + 1).padStart(2, '0')}</p>
              <p className="text-3xl md:text-5xl font-light tracking-[-0.04em] leading-[1.05]">{t(f)}</p>
            </Reveal>
          ))}
        </section>

        <Marquee text={tt('Kyoto machiya', '京都の町家')} direction={-1} />

        {/* reports */}
        <Heading id="reports" count={`(${reports.length})`}>{tt('Reports', 'レポート')}</Heading>
        <div className="rule">{renderOffers(reports, 1)}</div>

        <Marquee text={tt('Know your price', '適正価格を知る')} />

        {/* services */}
        <Heading id="services" count={`(${services.length})`}>{tt('Services', 'サービス')}</Heading>
        <div className="rule">{renderOffers(services, reports.length + 1)}</div>

        {/* contact */}
        <Marquee text={tt("Let's talk", 'ご相談ください')} direction={-1} />

        <section id="contact" className="relative scroll-mt-16 dots mt-16 px-5 md:px-8 pt-24 pb-16">
          <div className="grid grid-cols-[4rem_1fr] md:grid-cols-[33%_1fr] gap-y-10 text-3xl md:text-6xl font-light tracking-[-0.04em] leading-[1.05]">
            <span className="text-2xl md:text-5xl">E</span>
            <div>
              {tt('Where does your house stand?', 'あなたの町家の現在地は？')}
              <br />
              <a className="lnk" href={mail('BFO Consulting Inquiry')}>↘ {EMAIL}</a>
            </div>
            <span className="text-2xl md:text-5xl">A</span>
            <div>{tt('Kyoto, Japan', '日本、京都')}</div>
            <span className="text-2xl md:text-5xl">N</span>
            <p className="text-xs tracking-normal leading-relaxed max-w-md font-normal">{t(C.notice)}</p>
          </div>
          <div className="flex justify-between items-end mt-24 text-xs">
            <span>©{new Date().getFullYear()} BFO Consulting</span>
            <a href="#top" className="text-3xl" aria-label="Back to top">↑</a>
          </div>
        </section>
      </main>
    </div>
  );
}
