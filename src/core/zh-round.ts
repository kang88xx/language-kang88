/** first는 해당 수강권의 첫 누적 회차, total은 신청한 수업 수다. */
export interface ZhTerm { first: number; start: string; end: string; total?: number }

export function zhRound(n: number, terms: readonly ZhTerm[] = []) {
  const term = terms.findLast((entry) => entry.first <= n);
  const number = n - (term?.first ?? 1) + 1;
  const renewed = (term?.first ?? 1) > 1;
  return { number, renewed, term, label: renewed ? `재등록 ${number}회` : `${number}회` };
}
