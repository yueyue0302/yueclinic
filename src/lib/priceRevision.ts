import revision from '../../data/priceRevision.json';

export type PriceRevisionLocale = 'ja' | 'en' | 'zh';
type RevisedPrice = { previous: number; current: number };
const aliases: Record<string, string> = {
  kuma_tori: 'ura_dasshi',
  sekkai_ganken: 'scarless_futae',
  uwamabuta_dasshi: 'uwamabuta_dasshi_in_futae',
};

export const priceRevision = revision;

export function getPriceRevision(id: string): RevisedPrice | undefined {
  return (revision.items as Record<string, RevisedPrice>)[aliases[id] || id];
}

export function yen(amount: number, suffix = '') {
  return `¥${amount.toLocaleString('ja-JP')}${suffix}`;
}

function dateLabel(date: string, locale: PriceRevisionLocale) {
  const [year, month, day] = date.split('-').map(Number);
  if (locale === 'ja') return `${year}年${month}月${day}日`;
  if (locale === 'zh') return `${year}年${month}月${day}日`;
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function previousPriceNote(id: string, locale: PriceRevisionLocale = 'ja', suffix = '') {
  const price = getPriceRevision(id);
  if (!price) return '';
  const deadline = dateLabel(revision.previousConsultationDeadline, locale);
  const amount = yen(price.previous, suffix);
  if (locale === 'en') return `(Consultation by ${deadline}: ${amount})`;
  if (locale === 'zh') return `（${deadline}及之前已面诊的患者：${amount}）`;
  return `（${deadline}までにご相談の方：${amount}）`;
}

export function revisionNoticeText(locale: PriceRevisionLocale = 'ja') {
  const start = dateLabel(revision.effectiveConsultationDate, locale);
  const deadline = dateLabel(revision.previousConsultationDeadline, locale);
  if (locale === 'en') return `For the revised procedures, the main photo-monitor prices apply to consultations on or after ${start}. Patients who have their consultation by ${deadline} qualify for the previous prices shown in parentheses. Standard prices are unchanged.`;
  if (locale === 'zh') return `本次调整的项目以新案例照片优惠价为主显示，适用于${start}及之后面诊的患者。${deadline}及之前已面诊的患者适用括号内的原价。通常价格不变。`;
  return `改定対象の施術は、${start}以降のカウンセリングから適用する新しいモニター価格を主に表示しています。${deadline}までにご相談済みの方は、括弧内の旧料金が適用されます。通常料金は変更ありません。`;
}
