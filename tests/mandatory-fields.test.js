describe("mandatory fields", () => {
  let coins;

  ("use strict");
  const fs = require("fs");
  let rawdata = fs.readFileSync("coins_build.json");
  coins = JSON.parse(rawdata);

  describe.each(
    coins.map((c) => {
      return {
        notabene_asset: c.notabene_asset,
        asset: c,
      };
    })
  )("Coin: $notabene_asset", ({ notabene_asset, asset }) => {
    test.skip("check asset_type", () => {
      expect(asset.asset_type).toBeDefined();
      expect(asset.asset_type).not.toEqual("");
    });
    test("check notabene_asset", () => {
      expect(asset.notabene_asset).toBeDefined();
      expect(asset.notabene_asset).not.toEqual("");
    });
    test("check notabene_description", () => {
      expect(asset.notabene_description).toBeDefined();
      expect(asset.notabene_description).not.toEqual("");
    });
    test("check decimals", () => {
      expect(asset.decimals).toBeDefined();
      expect(asset.decimals).not.toEqual("");
    });
    test("check coingecko_id or coinmarketcap_id or iso4217", () => {
      expect(asset.coingecko_id || asset.coinmarketcap_id || asset.iso4217).toBeTruthy();
      if (asset.coingecko_id) expect(asset.coingecko_id).not.toEqual("");
      if (asset.coinmarketcap_id) expect(asset.coinmarketcap_id).not.toEqual("");
      if (asset.iso4217) expect(asset.iso4217).not.toEqual("");
    });
    test("check notabene_network", () => {
      expect(asset.notabene_network).toBeDefined();
      expect(asset.notabene_network).not.toEqual("");
    });
  });
});
