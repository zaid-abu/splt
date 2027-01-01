import type { User } from "@/shared/model";

import { calculateCustomSum, generateSplits } from "./splits";

const users = [
  { id: "a", name: "A" },
  { id: "b", name: "B" },
  { id: "c", name: "C" },
] as unknown as User[];

describe("legacy expense split adapter", () => {
  it("keeps custom sums in minor units", () => {
    expect(calculateCustomSum(users.slice(0, 2), { a: "5.005", b: "5.00" }, "USD")).toBe(5);
    expect(calculateCustomSum(users.slice(0, 2), { a: "5.00", b: "5.00" }, "USD")).toBe(10);
  });

  it("distributes equal zero-decimal currency remainders", () => {
    const result = generateSplits(users, 100, "equal", {}, {}, "JPY");

    expect(result.map((split) => split.amount)).toEqual([34, 33, 33]);
  });

  it("rounds percentage splits to currency minor units", () => {
    const result = generateSplits(
      users.slice(0, 2),
      10.01,
      "percentage",
      {},
      { a: "50", b: "50" },
      "USD"
    );

    expect(result.map((split) => split.amount)).toEqual([5.01, 5]);
  });
});
