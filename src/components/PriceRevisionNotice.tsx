import Link from 'next/link';
import { previousPriceNote, revisionNoticeText, type PriceRevisionLocale } from '../lib/priceRevision';

export function PriceRevisionNote({ id, locale = 'ja', suffix = '' }: { id: string; locale?: PriceRevisionLocale; suffix?: string }) {
  const note = previousPriceNote(id, locale, suffix);
  if (!note) return null;
  return <small style={{ display: 'block', flexBasis: '100%', marginTop: '0.3rem', color: '#666', fontSize: '0.75rem', fontWeight: 400, lineHeight: 1.65, whiteSpace: 'normal' }}>{note}</small>;
}

export default function PriceRevisionNotice({ locale = 'ja', historical = false }: { locale?: PriceRevisionLocale; historical?: boolean }) {
  const heading = { ja: '2027年2月からのモニター料金について', en: 'Photo-monitor fees from February 2027', zh: '关于2027年2月起的案例照片优惠价' }[locale];
  return (
    <aside aria-label={heading} style={{ maxWidth: '860px', margin: '1rem auto 1.5rem', padding: '1rem', border: '1px solid var(--color-accent-light)', borderRadius: '8px', background: '#fdfdf9', color: '#4a433b', fontSize: '0.85rem', lineHeight: 1.8 }}>
      <p style={{ fontWeight: 600, marginBottom: '0.35rem' }}>{heading}</p>
      {historical && <p style={{ marginBottom: '0.35rem' }}>記事内の料金は執筆時点のものです。現在ご案内している料金と適用条件は、<Link href="/prices" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>メニュー・料金表</Link>をご確認ください。</p>}
      <p style={{ margin: 0 }}>{revisionNoticeText(locale)}</p>
    </aside>
  );
}
