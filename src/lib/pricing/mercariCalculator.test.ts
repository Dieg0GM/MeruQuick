import { describe, expect, it } from "vitest";

import {
  calculateMercariProfit,
  calculatePriceForTargetProfit,
  formatJpy,
  formatShippingBlock,
  getShippingOption,
  MERCARI_SHIPPING_OPTIONS,
} from "./mercariCalculator";

describe("mercariCalculator", () => {
  it("contains all official Rakuraku, Yuyu, and buyer-pays shipping tiers", () => {
    const byId = Object.fromEntries(
      MERCARI_SHIPPING_OPTIONS.map((o) => [o.id, o.priceJpy]),
    );
    expect(byId.rakuraku_nekopos).toBe(210);
    expect(byId.rakuraku_compact).toBe(520);
    expect(byId.rakuraku_60).toBe(750);
    expect(byId.rakuraku_80).toBe(850);
    expect(byId.rakuraku_100).toBe(1050);
    expect(byId.yuyu_post_mini).toBe(180);
    expect(byId.yuyu_post).toBe(215);
    expect(byId.yuyu_plus).toBe(520);
    expect(byId.yuyu_60).toBe(750);
    expect(byId.yuyu_80).toBe(870);
    expect(byId.buyer_pays).toBe(0);
  });

  it("calculates Mercari 10% fee with Math.floor and net profit accurately", () => {
    // 2,999 * 0.10 = 299.9 -> floor = 299
    const res = calculateMercariProfit({
      sellingPrice: 2999,
      shippingId: "rakuraku_nekopos",
      costPrice: 500,
    });

    expect(res.mercariFee).toBe(299);
    expect(res.shippingCost).toBe(210);
    expect(res.salesProceeds).toBe(2490);
    expect(res.netProfit).toBe(1990);
    expect(res.profitMarginPct).toBe(66.4);
    expect(res.isProfitable).toBe(true);
    expect(res.belowMinPrice).toBe(false);
  });

  it("handles buyer_pays (¥0 shipping) and zero/negative selling prices safely", () => {
    const buyerRes = calculateMercariProfit({
      sellingPrice: 10000,
      shippingId: "buyer_pays",
    });
    expect(buyerRes.mercariFee).toBe(1000);
    expect(buyerRes.shippingCost).toBe(0);
    expect(buyerRes.netProfit).toBe(9000);
    expect(buyerRes.profitMarginPct).toBe(90);

    const zeroRes = calculateMercariProfit({
      sellingPrice: 0,
      shippingId: "rakuraku_60",
      costPrice: 300,
    });
    expect(zeroRes.mercariFee).toBe(0);
    expect(zeroRes.netProfit).toBe(-1050);
    expect(zeroRes.profitMarginPct).toBe(0);
    expect(zeroRes.isProfitable).toBe(false);
  });

  it("flags selling prices below Mercari ¥300 minimum", () => {
    const res = calculateMercariProfit({
      sellingPrice: 250,
      shippingId: "yuyu_post_mini",
    });
    expect(res.belowMinPrice).toBe(true);
  });

  it("reverse-calculates exact minimum selling price for target profit", () => {
    const price = calculatePriceForTargetProfit({
      targetProfit: 1000,
      shippingId: "rakuraku_nekopos",
      costPrice: 0,
    });
    // 1344 - floor(134.4) - 210 = 1344 - 134 - 210 = 1000
    expect(price).toBe(1344);
    const verify = calculateMercariProfit({
      sellingPrice: price,
      shippingId: "rakuraku_nekopos",
      costPrice: 0,
    });
    expect(verify.netProfit).toBeGreaterThanOrEqual(1000);

    const oneLess = calculateMercariProfit({
      sellingPrice: price - 1,
      shippingId: "rakuraku_nekopos",
      costPrice: 0,
    });
    expect(oneLess.netProfit).toBeLessThan(1000);
  });

  it("reverse-calculates accurately with purchase cost included", () => {
    const price = calculatePriceForTargetProfit({
      targetProfit: 5000,
      shippingId: "yuyu_80",
      costPrice: 3000,
    });
    const verify = calculateMercariProfit({
      sellingPrice: price,
      shippingId: "yuyu_80",
      costPrice: 3000,
    });
    expect(verify.netProfit).toBeGreaterThanOrEqual(5000);
    const oneLess = calculateMercariProfit({
      sellingPrice: price - 1,
      shippingId: "yuyu_80",
      costPrice: 3000,
    });
    expect(oneLess.netProfit).toBeLessThan(5000);
  });

  it("formats Japanese shipping block with method, days, and prefecture", () => {
    const block = formatShippingBlock({
      shippingId: "rakuraku_compact",
      dispatchDays: "1~2日",
      prefecture: "大阪府",
    });
    expect(block).toContain("【発送について】");
    expect(block).toContain("らくらくメルカリ便（宅急便コンパクト）");
    expect(block).toContain("匿名配送・追跡あり");
    expect(block).toContain("1~2日で発送");
    expect(block).toContain("大阪府");

    const buyerBlock = formatShippingBlock({
      shippingId: "buyer_pays",
      dispatchDays: "4~7日",
      prefecture: "北海道",
    });
    expect(buyerBlock).toContain("着払い（購入者負担）");
    expect(buyerBlock).not.toContain("匿名配送");
    expect(buyerBlock).toContain("4~7日で発送");
    expect(buyerBlock).toContain("北海道");
  });

  it("formats JPY currency cleanly for positive and negative values", () => {
    expect(formatJpy(21570)).toBe("¥21,570");
    expect(formatJpy(0)).toBe("¥0");
    expect(formatJpy(-520)).toBe("-¥520");
    expect(getShippingOption("yuyu_plus").priceJpy).toBe(520);
  });
});
