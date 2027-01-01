export const browStandardCare = 'カニューレによる麻酔と手術用顕微鏡を使った縫合';
export const browAdditionalCare = 'ROOF切除、眼窩脂肪調整、眼輪筋調整、眼輪筋弁リフト';
export const browFeeSummary = `麻酔時の痛みに配慮し、全例でカニューレを使用します。手術用顕微鏡での縫合と、必要に応じて行う${browAdditionalCare}も料金に含まれます。`;

export const suturePhotos = '手術当日と術後2か月の計2回です。';
export const incisionPhotos = '原則3回（手術当日・抜糸日・術後4か月）です。必要な場合のみ、追加で1回撮影します。';

export const monitorConditionsById: Record<string, string> = {
  futae_maibotsu: suturePhotos,
  mayushita_sekka: incisionPhotos,
  sekkai_ganken: incisionPhotos,
  scarless_futae: incisionPhotos,
  scarless_ganken: incisionPhotos,
  megashira_sekkai: incisionPhotos,
  mejiri_sekka: incisionPhotos,
  mejiri_jintai: incisionPhotos,
  mejiri_tareme: `目尻切開など切開を伴う場合は、${incisionPhotos}切開を伴わない場合は術後2か月に撮影します。`,
  tareme_keisei: '術後2か月に撮影します。',
  ganken_masaki: '術後2か月と4か月に撮影します。',
  ura_ganken: '術後2か月と4か月に撮影します。',
  kuma_tori: `皮膚の切開と抜糸を伴う場合は、${incisionPhotos}それ以外の術式は術後3か月に撮影します。`,
  ura_dasshi: '術後3か月に撮影します。',
  ura_hamura: '術後3か月に撮影します。',
  omote_hamura: incisionPhotos,
  shita_ganken: incisionPhotos,
};
