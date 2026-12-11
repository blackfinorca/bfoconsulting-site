export type Language = 'en' | 'ja';

export interface Bilingual {
  en: string;
  ja: string;
}

export interface Stat {
  stat: string;
  label: Bilingual;
  detail: Bilingual;
}

export interface Offer {
  id: string;
  kind: 'report' | 'service';
  title: Bilingual;
  description: Bilingual;
  /** One headline number, marketing-level only. */
  figure: Bilingual;
}

export const SITE_CONTENT = {
  headline: {
    word: { en: 'decide', ja: '判断' },
    sub: { en: 'with the data.', ja: 'データで。' },
    descriptor: {
      en: 'Kyoto machiya research and pricing for owners. 628,864 guest reviews read.',
      ja: '京都の町家オーナーのためのリサーチと価格分析。628,864件の宿泊レビューを分析。',
    },
  },

  intro: {
    en: 'We read 628,864 guest reviews of 1,729 Kyoto lodgings, 25,927 of them from 696 whole houses like yours, and show you where your house stands on score and price.',
    ja: '京都の宿泊施設1,729軒、628,864件の宿泊レビュー（うち一棟貸し696軒・25,927件）を分析し、あなたの町家のスコアと価格の位置をお示しします。',
  },

  stats: [
    {
      stat: '628,864',
      label: { en: 'Guest reviews read', ja: '分析した宿泊レビュー' },
      detail: { en: 'Across 1,729 Kyoto lodgings.', ja: '京都の宿泊施設1,729軒。' },
    },
    {
      stat: '696',
      label: { en: 'Whole houses like yours', ja: 'あなたと同じ一棟貸し' },
      detail: { en: '25,927 reviews from whole houses alone.', ja: '一棟貸しだけで25,927件のレビュー。' },
    },
    {
      stat: '13–20%',
      label: { en: 'Higher December price', ja: '12月の価格差' },
      detail: {
        en: 'Half a point of review score goes with a 13–20% higher December price.',
        ja: 'レビュースコア0.5点の差は、12月の価格で13〜20%の差に対応します。',
      },
    },
    {
      stat: '38–60%',
      label: { en: 'Underpriced', ja: '安すぎる価格' },
      detail: {
        en: '13 houses scoring 9.2 or above ask only 38–60% of what their score, ward and type predict.',
        ja: 'スコア9.2以上の13軒は、スコア・区・タイプから見込まれる価格の38〜60%しか取っていません。',
      },
    },
    {
      stat: '0.5% vs 5.2%',
      label: { en: 'Cleanliness complaints', ja: '清潔さへの不満' },
      detail: {
        en: 'Top-quarter houses against bottom-quarter houses, in the same wards, with the same steep stairs.',
        ja: '同じ区・同じ急階段でも、上位4分の1と下位4分の1でこれだけ違います。',
      },
    },
    {
      stat: '34.4% vs 11.5%',
      label: { en: 'Host praise', ja: 'ホストへの称賛' },
      detail: {
        en: 'Operating practice, not the building, separates the best houses from the worst.',
        ja: '分かれ目は建物ではなく、運営のやり方です。',
      },
    },
  ] as Stat[],

  findings: [
    {
      en: 'Higher-scoring houses charge more and sell as many nights.',
      ja: 'スコアの高い家は、高い価格でも同じだけ売れています。',
    },
    {
      en: 'Operating practice separates the best houses from the worst.',
      ja: '最良の家と最悪の家を分けるのは、運営のやり方です。',
    },
  ] as Bilingual[],

  offers: [
    {
      id: 'benchmark',
      kind: 'service',
      title: { en: 'Kyoto pricing data and a benchmark of your machiya', ja: '京都の価格データと町家ベンチマーク' },
      description: {
        en: 'December nightly prices for 1,422 Kyoto lodgings, including 492 whole houses, by ward and type. Your house is set against 20 comparable houses nearby on price, review score and sold-out nights.',
        ja: '京都1,422軒（うち一棟貸し492軒）の12月の宿泊価格を区・タイプ別に整理。近隣の同条件20軒と、価格・スコア・満室日数で比較します。',
      },
      figure: { en: '1,422 lodgings · 20 comparable houses', ja: '1,422軒 · 同条件20軒' },
    },
    {
      id: 'analysis',
      kind: 'service',
      title: { en: 'Full analysis of your rates and reviews, with a roadmap', ja: '料金とレビューの詳細分析とロードマップ' },
      description: {
        en: 'We compare your price with what your score, ward and type predict, and count your complaints against the market rate for 15 themes. You get a ranked fix list with a yen cost per item, a month-by-month schedule, and a target of the top quarter.',
        ja: 'スコア・区・タイプから見込まれる価格と比較し、15のテーマで不満の件数を市場水準と照合。円単位の費用付き優先順位リストと月ごとの工程表、上位4分の1（9.40以上）を目標に提示します。',
      },
      figure: { en: '15 themes · target 9.40', ja: '15テーマ · 目標9.40' },
    },
    {
      id: 'study',
      kind: 'report',
      title: { en: 'The Kyoto Machiya Guest Review Study', ja: '京都町家 ゲストレビュー調査' },
      description: {
        en: 'A 70-page report on what guests praise, what they punish, and what each complaint costs in review points, split by guest country, length of stay and month.',
        ja: 'ゲストが評価する点・減点する点、各不満がレビュー点をいくつ下げるかを、ゲストの国、滞在日数、月別にまとめた70ページの報告書。',
      },
      figure: { en: '70 pages · 628,864 reviews', ja: '70ページ · 628,864件' },
    },
    {
      id: 'top30',
      kind: 'report',
      title: { en: 'What the top 30 houses do differently', ja: 'トップ30の町家は何が違うのか' },
      description: {
        en: 'The league table of the 30 best-rated properties, and a comparison of the top 70 houses against the bottom 70 on 11 measures. Three top houses are described in detail: how they greet, stock and host.',
        ja: '評価上位30施設のランキングと、上位70軒・下位70軒を11項目で比較。上位3軒は、出迎え・備品・おもてなしの実際を詳しく紹介します。',
      },
      figure: { en: 'Top 30 · 11 measures', ja: 'トップ30 · 11項目' },
    },
    {
      id: 'pricing',
      kind: 'report',
      title: { en: 'How to set prices: a pricing guide for Kyoto machiya owners', ja: '価格の決め方：京都町家オーナーのための料金ガイド' },
      description: {
        en: 'The nightly rate, the minimum stay and the weekly check, without a revenue manager or a pricing tool. Includes a rate card for the whole year and the two price bands where Kyoto accommodation tax makes guests pay more than you gain.',
        ja: '収益管理者も料金ツールも使わずに、宿泊料金・最低宿泊日数・毎週の点検を整えるガイド。年間のレート表と、京都の宿泊税で「上げた分以上にゲストの負担が増える」2つの価格帯を収録。',
      },
      figure: { en: '12-month rate card', ja: '年間レート表付き' },
    },
    {
      id: 'monitoring',
      kind: 'service',
      title: { en: 'Competitor monitoring by email', ja: '競合モニタリング（メール配信）' },
      description: {
        en: 'A weekly report on the houses you select: their prices for the coming months, sold-out dates, new reviews and score changes, with your underpriced dates flagged.',
        ja: '選んだ競合の今後の価格、満室日、新着レビュー、スコア変動を毎週メールでお届け。価格が安すぎる日付は自動でお知らせします。',
      },
      figure: { en: 'Weekly', ja: '毎週配信' },
    },
    {
      id: 'checklist',
      kind: 'report',
      title: { en: "The owner's checklist and staff cards", ja: 'オーナー用チェックリストとスタッフカード' },
      description: {
        en: 'A 54-item walk-through of your house, a turnover card for your cleaner and a booking card for your host, with Japanese checklists for both.',
        ja: '町家を点検する54項目のチェックリスト、清掃スタッフ用の入れ替えカード、ホスト用の予約カード。清掃・ホスト用の日本語版付き。',
      },
      figure: { en: '54 items · 2 staff cards', ja: '54項目 · スタッフカード2種' },
    },
    {
      id: 'rules',
      kind: 'service',
      title: { en: 'Kyoto rules and tax briefing', ja: '京都のルールと宿泊税のブリーフィング' },
      description: {
        en: "What the city's draft staffing rule means for your licence, and the accommodation tax due for each party size since March 2026.",
        ja: '市の人員配置ルール案があなたの許可に何を意味するか、2026年3月以降の宿泊人数別の宿泊税額を解説します。',
      },
      figure: { en: 'Tax by party size', ja: '人数別の宿泊税' },
    },
  ] as Offer[],

  notice: {
    en: 'Regulatory information summarizes public sources and is not legal advice. We never disclose property names or client data.',
    ja: '法規制の情報は公的資料の要約であり、法的助言ではありません。施設名や顧客データは開示しません。',
  } as Bilingual,
};
