import Link from 'next/link';
import BrowFeeInclusions from '../../components/BrowFeeInclusions';
import MonitorSchedule from '../../components/MonitorSchedule';
import { browFeeSummary } from '../../lib/treatmentInfo';
import PriceRevisionNotice, { PriceRevisionNote } from '../../components/PriceRevisionNotice';
import { priceRevision } from '../../lib/priceRevision';
import pricesData from '../../../data/prices.json';
import menuDetailsData from '../../../data/menuDetails.json';
import {
  pricePageCopy,
  translatedCategoryNames,
  translatedRows,
  type PricesLocale,
} from './priceTranslations';

type PriceItem = {
  id: string;
  name: string;
  price: number;
  priceSuffix?: string;
  description?: string;
};

type PriceCategory = {
  id: string;
  name: string;
  items: PriceItem[];
};

type MenuDetails = {
  catchphrase?: string;
  priceSimulation?: string;
};

type PriceTableRow = {
  id: string;
  name: string;
  parentName?: string;
  description?: string;
  summary: string;
  price: string;
  priceLabel?: string;
  usualPrice?: string;
  href?: string;
};

const categories = pricesData.categories as PriceCategory[];
const menuDetails = menuDetailsData as Record<string, MenuDetails>;
const archivedPriceRowIds = new Set([
  'uwamabuta_dasshi_in_futae',
  'tain_basshi_sekkai',
  'tain_basshi_maibotsu',
  'tain_basshi_korea',
]);

const detailedRowsById: Record<string, PriceTableRow[]> = {
  futae_maibotsu: [
    {
      id: 'included_basic_fees',
      name: '診察料・麻酔代・薬代・院長指名料・当院手術の抜糸代・消費税',
      parentName: '基本費用',
      description: '通常のゆえクリ施術に含まれます',
      summary: '表示料金に必要な基本費用を含めています。細かな名目で総額が見えにくくならないよう、診察料・麻酔代・薬代・院長指名料・当院手術の抜糸代・消費税を別途請求していません。',
      price: '¥0',
      usualPrice: '¥0',
    },
    {
      id: 'futae_maibotsu',
      name: '二重埋没法（自然癒着法６往復）',
      parentName: '二重埋没法',
      description: '自然癒着法６点',
      summary: '2点留めや従来の自然癒着法より固定範囲と力の分散を重視。',
      price: yen(priceRevision.items.futae_maibotsu.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥136,000',
      href: '/menus/futae_maibotsu',
    },
    {
      id: 'uwamabuta_dasshi_in_futae',
      name: '上まぶた脂肪とり',
      parentName: '二重埋没法',
      description: '希望があれば埋没法に追加可能',
      summary: '腫れぼったさが強い方に、埋没法と同時に追加できます。',
      price: yen(priceRevision.items.uwamabuta_dasshi_in_futae.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥40,000',
      href: '/menus/futae_maibotsu',
    },
  ],
  ganken_masaki: [
    {
      id: 'ganken_masaki',
      name: '真崎式 切らない眼瞼下垂',
      parentName: '切らない眼瞼下垂',
      description: 'ミュラー筋・挙筋腱膜タッキング',
      summary: '切開せず、ミュラー筋と挙筋腱膜を糸でタッキング。眉下切開との組み合わせも相談できます。',
      price: yen(priceRevision.items.ganken_masaki.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥200,000',
      href: '/menus/ganken_masaki',
    },
  ],
  kuma_tori: [
    {
      id: 'ura_dasshi',
      name: '経結膜脱脂',
      parentName: 'クマ取り',
      description: '脂肪取りのみ',
      summary: '目の下のふくらみの原因となる脂肪を、まぶたの裏側から取り除きます。',
      price: yen(priceRevision.items.ura_dasshi.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥160,000',
      href: '/menus/kuma_tori',
    },
    {
      id: 'ura_hamura',
      name: '裏ハムラ法',
      parentName: 'クマ取り',
      description: 'まぶたの裏から脂肪移動',
      summary: '表側を切開せず、脂肪を凹みに移動してクマを改善します。',
      price: yen(priceRevision.items.ura_hamura.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥280,000',
      href: '/menus/kuma_tori',
    },
    {
      id: 'shita_ganken',
      name: '下まぶたたるみ取り',
      parentName: 'クマ取り',
      description: '下眼瞼皮膚除すう術',
      summary: '余った皮膚を切除し、目の下のたるみや小ジワを整えます。',
      price: yen(priceRevision.items.shita_ganken.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥200,000',
      href: '/menus/kuma_tori',
    },
    {
      id: 'omote_hamura',
      name: '表ハムラ法',
      parentName: 'クマ取り',
      description: '皮膚切開での脂肪移動＋眼輪筋等処置',
      summary: '皮膚切開で脂肪移動・余剰皮膚・眼輪筋を複合的に整えます。',
      price: yen(priceRevision.items.omote_hamura.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥360,000',
      href: '/menus/kuma_tori',
    },
  ],
  mejiri_tareme: [
    {
      id: 'mejiri_sekka',
      name: '目尻切開のみ',
      parentName: 'タレ目形成・目尻切開',
      description: '目の横幅を外側へ広げる手術',
      summary: '目尻を外側へ広げ、切れ長で自然な目元を目指します。',
      price: '¥40,000',
      priceLabel: 'モニター価格',
      usualPrice: '¥80,000',
      href: '/menus/mejiri_tareme',
    },
    {
      id: 'tareme_keisei',
      name: 'タレ目形成（グラマラスライン）のみ',
      parentName: 'タレ目形成・目尻切開',
      description: '下まぶたのラインを下げる手術',
      summary: 'つり目感をやわらげ、優しい印象の目元を目指します。',
      price: '¥80,000',
      priceLabel: 'モニター価格',
      usualPrice: '¥160,000',
      href: '/menus/mejiri_tareme',
    },
    {
      id: 'mejiri_tareme_combo',
      name: '目尻切開 ＋ タレ目形成 複合',
      parentName: 'タレ目形成・目尻切開',
      description: '横幅と下方向の変化を同時に調整',
      summary: '目尻切開とタレ目形成を組み合わせ、外側・下側への変化を狙います。',
      price: '¥120,000',
      priceLabel: 'モニター価格',
      usualPrice: '¥240,000',
      href: '/menus/mejiri_tareme',
    },
    {
      id: 'mejiri_jintai',
      name: '目尻靱帯移動セット（外眼角靱帯骨膜固定）',
      parentName: 'タレ目形成・目尻切開',
      description: '靱帯移動を含む高度なセット',
      summary: '目尻の靱帯を移動させ、後戻りしにくい大きな変化を目指します。',
      price: '¥200,000',
      priceLabel: 'モニター価格',
      usualPrice: '¥400,000',
      href: '/menus/mejiri_tareme',
    },
  ],
  sekkai_ganken: [
    {
      id: 'scarless_futae',
      name: '二重全切開',
      description: '通常切開 / スカーレス切開',
      summary: '埋没法では難しい厚み・たるみを切開で整えます。',
      price: yen(priceRevision.items.scarless_futae.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥270,000',
      href: '/menus/sekkai_ganken',
    },
    {
      id: 'scarless_ganken',
      name: '眼瞼下垂',
      description: '通常切開 / スカーレス切開',
      summary: '目の開きに関わる筋肉・腱膜を調整し、眠そうな印象を改善します。',
      price: yen(priceRevision.items.scarless_ganken.current),
      priceLabel: 'モニター価格',
      usualPrice: '¥330,000',
      href: '/menus/sekkai_ganken',
    },
  ],
  tain_basshi: [
    {
      id: 'tain_basshi_sekkai',
      name: '他院の切開法の抜糸',
      parentName: '他院施術の抜糸',
      description: '目元・前額リフトの抜糸',
      summary: '他院で受けた切開法や前額リフトの糸を、医師が丁寧に抜糸します。',
      price: '',
      usualPrice: '¥20,000',
      href: '/menus/tain_basshi',
    },
    {
      id: 'tain_basshi_maibotsu',
      name: '他院の埋没法の糸の抜糸',
      parentName: '他院施術の抜糸',
      description: '埋没法と同時施術 / 抜糸のみ',
      summary: '埋没法と同時施術は1本¥3,000、抜糸のみは1本¥10,000です。',
      price: '',
      usualPrice: '1本 ¥3,000〜',
      href: '/menus/tain_basshi',
    },
    {
      id: 'tain_basshi_korea',
      name: '韓国美容外科の埋没法（外側に残る糸）の抜糸',
      parentName: '他院施術の抜糸',
      description: '外側に残る糸の抜糸',
      summary: '外側に残る糸が気になる場合の抜糸にも対応します。',
      price: '',
      usualPrice: '¥10,000',
      href: '/menus/tain_basshi',
    },
    {
      id: 'kajihara_referral_visit',
      name: '梶原アイクリニック紹介のための受診',
      parentName: '梶原アイクリニック紹介関連',
      description: '初診料・検査代含む',
      summary: '福岡の梶原アイクリニックで眼瞼下垂・眼瞼皮膚弛緩の手術を希望する方向けの受診です。通常のゆえクリ手術では診察料は無料です。',
      price: '',
      usualPrice: '¥3,000',
      href: '/kajihara-eye-clinic',
    },
    {
      id: 'kajihara_postop_suture_removal',
      name: '梶原アイクリニックで手術後の抜糸',
      parentName: '梶原アイクリニック紹介関連',
      description: '梶原アイクリニック術後の抜糸',
      summary: '梶原アイクリニックで手術を受けた方向けの術後抜糸です。ゆえクリで行った通常手術の術後抜糸代は無料です。',
      price: '',
      usualPrice: '¥4,000',
      href: '/kajihara-eye-clinic',
    },
  ],
};

function yen(price: number, suffix = '') {
  return `¥${price.toLocaleString('ja-JP')}${suffix}`;
}

function priceLabel(item: PriceItem) {
  return item.id === 'tain_basshi' ? '定価' : 'モニター価格';
}

function normalPrice(details?: MenuDetails) {
  const match = details?.priceSimulation?.match(/通常\s*¥[\d,]+/);
  return match ? match[0].replace(/^通常\s*/, '') : '';
}

function tableRowsForItem(item: PriceItem): PriceTableRow[] {
  const detailedRows = detailedRowsById[item.id];
  if (detailedRows) return detailedRows;

  const details = menuDetails[item.id] || {};
  return [
    {
      id: item.id,
      name: item.name,
      parentName: item.description || undefined,
      summary: item.id === 'mayushita_sekka'
        ? browFeeSummary
        : details.catchphrase || item.description || '詳しい適応はカウンセリングで確認します。',
      price: yen(item.price, item.priceSuffix),
      priceLabel: priceLabel(item),
      usualPrice: normalPrice(details),
      href: `/menus/${item.id}`,
    },
  ];
}

type PricesTableContentProps = {
  includeArchivedRows?: boolean;
  locale?: PricesLocale;
};

export default function PricesTableContent({ includeArchivedRows = false, locale = 'ja' }: PricesTableContentProps) {
  const copy = pricePageCopy[locale];
  const visibleCategories = includeArchivedRows
    ? categories
    : categories.map((category) => ({
        ...category,
        items: category.items.filter((item) => item.id !== 'mejiri_tareme'),
      }));
  const rowsForItem = (item: PriceItem) => {
    const rows = tableRowsForItem(item);
    return includeArchivedRows ? rows : rows.filter((row) => !archivedPriceRowIds.has(row.id));
  };
  const localizedRowsForItem = (item: PriceItem) =>
    rowsForItem(item).map((row) => {
      if (locale === 'ja') return row;
      return { ...row, ...translatedRows[locale][row.id] };
    });
  const categoryName = (category: PriceCategory) => {
    if (locale === 'ja') return category.name;
    return translatedCategoryNames[locale][category.id as keyof typeof translatedCategoryNames[typeof locale]] || category.name;
  };
  const localizedPriceLabel = (label?: string) => {
    if (!label || locale === 'ja') return label;
    return label === '定価' ? copy.regularLabel : copy.monitorLabel;
  };
  const allRows = visibleCategories.flatMap((category) => category.items.flatMap(localizedRowsForItem));
  const itemListStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: copy.schemaName,
    itemListElement: allRows.map((row, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: row.name,
      url: `https://yueclinic.com${row.href || '/prices'}`,
    })),
  };

  return (
    <article lang={copy.lang} className="section fade-in" style={{ maxWidth: '1080px', marginTop: '1rem', paddingTop: '1.5rem' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListStructuredData) }}
      />

      <header style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <p style={{ color: 'var(--color-button)', fontWeight: 600, marginBottom: '0.8rem' }}>
          {copy.eyebrow}
        </p>
        <h1 className="section__title" style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
          <span>{copy.title}</span>
          <span style={{ color: '#888', fontSize: '0.78rem', fontWeight: 400 }}>{copy.oneEyeDiscount}</span>
        </h1>
      </header>

      <div style={{ maxWidth: '760px', margin: '0 auto 2.4rem', border: '1px solid var(--color-accent-light)', borderRadius: '8px', background: '#fdfdf9', padding: '1rem', textAlign: 'center', color: '#4a433b' }}>
        <div style={{ fontSize: '0.82rem', color: 'var(--color-button)', fontWeight: 700, letterSpacing: '0.04em', marginBottom: '0.25rem' }}>
          {copy.campaignLabel}
        </div>
        <div style={{ fontSize: '1.02rem', fontWeight: 700 }}>
          {copy.campaignPrices}
        </div>
        <div style={{ fontSize: '0.78rem', color: '#777', marginTop: '0.25rem', lineHeight: 1.6 }}>
          {copy.campaignCondition}
        </div>
        {locale === 'ja' && <BrowFeeInclusions />}
        {locale === 'ja' && (
          <details style={{ marginTop: '0.8rem', textAlign: 'left', fontSize: '0.88rem', lineHeight: 1.75 }}>
            <summary style={{ cursor: 'pointer' }}>モニター撮影の時期・回数</summary>
            <MonitorSchedule />
          </details>
        )}
      </div>

      <PriceRevisionNotice locale={locale} />

      {visibleCategories.map((category) => (
        <section key={category.id} style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.35rem', color: 'var(--color-button)', marginBottom: '1.2rem' }}>
            {categoryName(category)}
          </h2>
          <div className="prices-table-scroll-frame">
            <div className="prices-table-scroll-cue" aria-hidden="true">{copy.scrollCue}</div>
            <div className="prices-table-wrap">
              <table className="prices-table">
                <thead>
                  <tr>
                    <th>{copy.procedureHeader}</th>
                    <th>{copy.monitorHeader}</th>
                    <th>{copy.standardHeader}</th>
                    <th>{copy.contentHeader}</th>
                    <th>{copy.detailsHeader}</th>
                  </tr>
                </thead>
                <tbody>
                  {category.items.flatMap(localizedRowsForItem).map((row) => (
                      <tr key={row.id}>
                        <td className="prices-table__menu">
                          {row.href ? (
                            <Link href={row.href} className="prices-table__menu-link">
                              {row.name}
                            </Link>
                          ) : (
                            <span className="prices-table__menu-link">{row.name}</span>
                          )}
                          {row.parentName && (
                            <span className="prices-table__description">{row.parentName}</span>
                          )}
                          {row.description && (
                            <span className="prices-table__subdescription">{row.description}</span>
                          )}
                        </td>
                        <td className="prices-table__price">
                          <span>{row.price || '—'}</span>
                          {row.priceLabel && <small>{localizedPriceLabel(row.priceLabel)}</small>}
                          <PriceRevisionNote id={row.id} locale={locale} />
                        </td>
                        <td className="prices-table__usual">
                          {row.usualPrice || '—'}
                        </td>
                        <td className="prices-table__summary">
                          {row.summary}
                        </td>
                        <td className="prices-table__detail">
                          {row.href ? (
                            <Link href={row.href} className="prices-table__detail-link">
                              {copy.detailsLabel}
                            </Link>
                          ) : (
                            <span>-</span>
                          )}
                        </td>
                      </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ))}

      <p style={{ maxWidth: '860px', margin: '0 auto', color: '#666', fontSize: '0.86rem', lineHeight: 1.8 }}>
        {copy.footnote}
      </p>

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <a href={copy.ctaHref} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
          {copy.ctaLabel}
        </a>
      </div>
    </article>
  );
}
