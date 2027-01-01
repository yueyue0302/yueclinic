import { browAdditionalCare, browStandardCare } from '../lib/treatmentInfo';

export default function BrowFeeInclusions() {
  return (
    <section className="brow-inclusions">
      <h2>眉下切開の料金に含まれるもの</h2>
      <dl>
        <div>
          <dt>全例</dt>
          <dd>{browStandardCare}。麻酔時の痛みに配慮しています。</dd>
        </div>
        <div>
          <dt>必要時</dt>
          <dd>{browAdditionalCare}。医師が必要と判断した処置を行います。</dd>
        </div>
      </dl>
      <p>いずれも表示料金に含まれ、追加料金はかかりません。</p>
    </section>
  );
}
