/**
 * 统一计费计算模块（单一事实来源）
 * 严格区分月付、年付折合月均、一次性流量包及倍率折算，避免无效输入产生 NaN / Infinity。
 */

export interface PriceCalcResult {
  valid: boolean;
  value: number | null;
  formatted: string;
  note?: string;
}

function isPositiveFinite(n: unknown): n is number {
  return typeof n === 'number' && Number.isFinite(n) && n > 0;
}

export function formatCNY(amount: number | null | undefined): string {
  if (!isPositiveFinite(amount)) return '以结算页为准';
  const fixed = Number.isInteger(amount) ? String(amount) : amount.toFixed(2).replace(/0$/, '');
  return `¥${fixed}`;
}

export function formatCNYStrict2(amount: number | null | undefined): string {
  if (!isPositiveFinite(amount)) return '以结算页为准';
  return `¥${amount.toFixed(2)}`;
}

/** 月付每 GB 成本 = 月付金额 ÷ 月度流量 */
export function calcMonthlyPerGB(monthlyPrice: number | null, monthlyGB: number | null): PriceCalcResult {
  if (!isPositiveFinite(monthlyPrice) || !isPositiveFinite(monthlyGB)) {
    return { valid: false, value: null, formatted: '—', note: '缺少明确月付金额或月流量' };
  }
  const perGB = monthlyPrice / monthlyGB;
  return {
    valid: true,
    value: Number(perGB.toFixed(4)),
    formatted: `¥${perGB.toFixed(3)}/GB`,
  };
}

/** 年付折合月均 = 年付金额 ÷ 12 */
export function calcAnnualMonthlyAvg(annualPrice: number | null): PriceCalcResult {
  if (!isPositiveFinite(annualPrice)) {
    return { valid: false, value: null, formatted: '—', note: '缺少年付实际付款金额' };
  }
  const avg = annualPrice / 12;
  return {
    valid: true,
    value: Number(avg.toFixed(2)),
    formatted: `折合 ¥${avg.toFixed(2)}/月`,
  };
}

/** 年付每 GB 成本 = 年付金额 ÷ 已确认全年累计可用流量 */
export function calcAnnualPerGB(
  annualPrice: number | null,
  monthlyGB: number | null,
  confirmedRefreshesPerYear: number | null,
): PriceCalcResult {
  if (
    !isPositiveFinite(annualPrice) ||
    !isPositiveFinite(monthlyGB) ||
    !isPositiveFinite(confirmedRefreshesPerYear)
  ) {
    return { valid: false, value: null, formatted: '—', note: '全年累计刷新次数未确认时不做估算' };
  }
  const totalGB = monthlyGB * confirmedRefreshesPerYear;
  const perGB = annualPrice / totalGB;
  return {
    valid: true,
    value: Number(perGB.toFixed(4)),
    formatted: `¥${perGB.toFixed(3)}/GB`,
  };
}

/** 一次性流量包每 GB 成本 = 一次性付款金额 ÷ 总流量 */
export function calcOnetimePerGB(onetimePrice: number | null, totalGB: number | null): PriceCalcResult {
  if (!isPositiveFinite(onetimePrice) || !isPositiveFinite(totalGB)) {
    return { valid: false, value: null, formatted: '—', note: '总流量或一次性金额未明确' };
  }
  const perGB = onetimePrice / totalGB;
  return {
    valid: true,
    value: Number(perGB.toFixed(4)),
    formatted: `¥${perGB.toFixed(3)}/GB`,
  };
}

/** 优惠后参考价 = 原价 × 已确认折扣系数（如 0.8 代表 8 折） */
export function calcDiscountedPrice(originalPrice: number | null, discountFactor: number | null): PriceCalcResult {
  if (!isPositiveFinite(originalPrice) || !isPositiveFinite(discountFactor) || discountFactor >= 1) {
    return { valid: false, value: null, formatted: '—', note: '折扣系数未确认或无效' };
  }
  const discounted = originalPrice * discountFactor;
  return {
    valid: true,
    value: Number(discounted.toFixed(2)),
    formatted: `¥${discounted.toFixed(2)}`,
  };
}

/** 实际可用流量 = 标称流量 ÷ 计费倍率 */
export function calcEffectiveTraffic(nominalGB: number | null, multiplier: number | null): PriceCalcResult {
  if (!isPositiveFinite(nominalGB) || !isPositiveFinite(multiplier)) {
    return { valid: false, value: null, formatted: '—', note: '标称流量或倍率无效' };
  }
  const effective = nominalGB / multiplier;
  return {
    valid: true,
    value: Number(effective.toFixed(2)),
    formatted: `${effective.toFixed(1)} GB`,
  };
}
