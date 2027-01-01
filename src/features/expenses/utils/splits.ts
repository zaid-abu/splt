import type { SplitMethod, User } from "@/shared/model";
import { getCurrencyScale } from "@/features/money/currency";
import { minorToMajor, parseMinorInput } from "@/features/money/amount";

export interface SplitUser {
  id: string;
}

export function calculateEqualShare(includedMembers: SplitUser[], parsedAmount: number): number {
  return includedMembers.length > 0 ? parsedAmount / includedMembers.length : 0;
}

export function calculateCustomSum(
  includedMembers: SplitUser[],
  customAmounts: Record<string, string>,
  currency = "USD"
): number {
  const minor = includedMembers.reduce((sum, u) => {
    try {
      return sum + parseMinorInput((customAmounts[u.id] ?? "0").replace(",", "."), currency);
    } catch {
      return sum;
    }
  }, 0);
  return minor / 10 ** getCurrencyScale(currency);
}

export function calculatePercentSum(
  includedMembers: SplitUser[],
  customPercentages: Record<string, string>
): number {
  return includedMembers.reduce(
    (sum, u) => sum + (parseFloat(customPercentages[u.id] ?? "0") || 0),
    0
  );
}

export function generateSplits(
  includedMembers: User[],
  parsedAmount: number,
  splitMethod: SplitMethod,
  customAmounts: Record<string, string>,
  customPercentages: Record<string, string>,
  currency = "USD"
) {
  const scale = getCurrencyScale(currency);
  const totalMinor = Math.round(parsedAmount * 10 ** scale);
  const amountsMinor = includedMembers.map((u) => {
    if (splitMethod === "custom") {
      try {
        return parseMinorInput((customAmounts[u.id] ?? "0").replace(",", "."), currency);
      } catch {
        return 0;
      }
    }
    if (splitMethod === "percentage") {
      const percentage = parseFloat(customPercentages[u.id] ?? "0") || 0;
      return Math.floor((totalMinor * percentage) / 100);
    }
    return Math.floor(totalMinor / Math.max(includedMembers.length, 1));
  });
  let remainder = totalMinor - amountsMinor.reduce((sum, amount) => sum + amount, 0);
  for (let i = 0; remainder > 0 && includedMembers.length > 0; i += 1, remainder -= 1) {
    amountsMinor[i % includedMembers.length] += 1;
  }

  return includedMembers.map((u, index) => {
    return {
      userId: u.id,
      user: u,
      amount: minorToMajor(amountsMinor[index] ?? 0, currency),
    };
  });
}
