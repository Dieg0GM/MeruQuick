import { describe, expect, it } from "vitest";

import {
  parsePriceJpy,
  parseProductHtml,
  validatePublicHttpUrl,
} from "./parseProductHtml";

describe("validatePublicHttpUrl (SSRF protection)", () => {
  it("accepts valid public http/https product URLs", () => {
    expect(validatePublicHttpUrl("https://www.amazon.co.jp/dp/B0CL123456").ok).toBe(true);
    expect(validatePublicHttpUrl("https://item.rakuten.co.jp/shop/item-1/").ok).toBe(true);
    expect(validatePublicHttpUrl("https://www.sony.jp/ichigan/products/ILCE-7CM2/").ok).toBe(true);
  });

  it("blocks non-http protocols, localhost, private IPs, and cloud metadata IPs", () => {
    const blocked = [
      "file:///etc/passwd",
      "javascript:alert(1)",
      "ftp://example.com/file",
      "http://localhost:3000/api",
      "http://127.0.0.1:8080/admin",
      "http://10.0.0.1/internal",
      "http://192.168.1.1/router",
      "http://172.16.0.5/private",
      "http://169.254.169.254/latest/meta-data/",
      "http://[::1]:3000/",
      "http://[::ffff:127.0.0.1]/",
      "http://[::ffff:169.254.169.254]/latest/meta-data/",
      "http://[fe90::1]/",
      "http://2130706433/",
      "https://user:pass@example.com/product",
      "http://intranet/item",
    ];
    for (const url of blocked) {
      expect(validatePublicHttpUrl(url).ok, `expected ${url} to be blocked`).toBe(false);
    }
  });

  it("handles out-of-range numeric HTML entities without throwing", () => {
    const html = `<html><head><title>Camera &#99999999; &#x110000; Test</title></head></html>`;
    const res = parseProductHtml(html, "https://example.com/item");
    expect(res.title).toBe("Camera Test");
  });
});

describe("parseProductHtml", () => {
  it("extracts structured Product data from JSON-LD (including @graph)", () => {
    const html = `
      <!doctype html>
      <html lang="ja">
        <head>
          <title>Sony Store</title>
          <script type="application/ld+json">
            {
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Product",
                  "name": "SONY α7C II ボディ ブラック",
                  "brand": { "@type": "Brand", "name": "SONY" },
                  "mpn": "ILCE-7CM2",
                  "description": "有効約3300万画素フルサイズセンサー搭載のコンパクトミラーレス一眼。",
                  "offers": {
                    "@type": "Offer",
                    "priceCurrency": "JPY",
                    "price": "295900"
                  }
                }
              ]
            }
          </script>
        </head>
        <body></body>
      </html>
    `;

    const res = parseProductHtml(html, "https://www.sony.jp/ichigan/products/ILCE-7CM2/");
    expect(res.sourceType).toBe("json-ld");
    expect(res.sourceHost).toBe("www.sony.jp");
    expect(res.title).toBe("SONY α7C II ボディ ブラック");
    expect(res.brand).toBe("SONY");
    expect(res.model).toBe("ILCE-7CM2");
    expect(res.estimatedPriceJpy).toBe(295900);
    expect(res.description).toContain("3300万画素");
    expect(res.specs.length).toBeGreaterThanOrEqual(3);
  });

  it("falls back cleanly to OpenGraph metadata when JSON-LD is missing or malformed", () => {
    const html = `
      <html>
        <head>
          <script type="application/ld+json">{ invalid json here</script>
          <meta property="og:title" content="Nintendo Switch &amp; Proコントローラー セット" />
          <meta property="og:description" content="有機ELモデル ホワイト 本体セット" />
          <meta property="product:brand" content="Nintendo" />
          <meta property="product:price:amount" content="37,980円" />
        </head>
      </html>
    `;

    const res = parseProductHtml(html, "https://item.rakuten.co.jp/example/switch/");
    expect(res.sourceType).toBe("opengraph");
    expect(res.title).toBe("Nintendo Switch & Proコントローラー セット");
    expect(res.brand).toBe("Nintendo");
    expect(res.estimatedPriceJpy).toBe(37980);
    expect(res.description).toBe("有機ELモデル ホワイト 本体セット");
  });

  it("falls back to standard HTML title and meta description", () => {
    const html = `
      <html>
        <head>
          <title>Canon AE-1 フィルムカメラ 製品仕様</title>
          <meta name="description" content="クラシック35mm一眼レフカメラの仕様一覧です。" />
        </head>
      </html>
    `;

    const res = parseProductHtml(html, "https://canon.jp/ae1");
    expect(res.sourceType).toBe("html-meta");
    expect(res.title).toBe("Canon AE-1 フィルムカメラ 製品仕様");
    expect(res.description).toBe("クラシック35mm一眼レフカメラの仕様一覧です。");
    expect(res.estimatedPriceJpy).toBeNull();
  });

  it("parses JPY prices safely across formats", () => {
    expect(parsePriceJpy("¥24,800")).toBe(24800);
    expect(parsePriceJpy("12980円")).toBe(12980);
    expect(parsePriceJpy(4500)).toBe(4500);
    expect(parsePriceJpy("not a price")).toBeNull();
    expect(parsePriceJpy(0)).toBeNull();
  });
});
