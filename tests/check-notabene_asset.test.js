describe("notabene_asset field", () => {
  ("use strict");
  const fs = require("fs");
  const coins = JSON.parse(fs.readFileSync("coins_build.json"));
  const networks = JSON.parse(fs.readFileSync("networks_build.json"));
  const networkSufixes = networks.map((n) => n.notabene_asset_sufix);

  describe.each(
    coins.map((c) => {
      return {
        notabene_asset: c.notabene_asset,
        asset: c,
      };
    })
  )("Coin: $notabene_asset", ({ notabene_asset, asset }) => {
    test("all capital", () => {
      //TODO: Check what to do with this exceptions
      if (!["aUSDC", "cvxCRV"].includes(notabene_asset))
        expect(notabene_asset).toEqual(notabene_asset.toUpperCase());
    });

    test("only letters and numbers (+ dash and underscore)", () => {
      //TODO: Check what to do with this exceptions
      if (!["aUSDC", "cvxCRV"].includes(notabene_asset))
        expect(notabene_asset).toMatch(/^[A-Z0-9\-_]*$/);
    });

    test("check if _ is only for version", () => {
      if (notabene_asset.split("_")[1]) {
        expect(notabene_asset.split("_")[1]).toMatch(/^V[0-9]$/);
      }
    });

    test("check if sufix is on supported networks suffix", () => {
      if (notabene_asset.split("-")[1]) {
        expect(
          networkSufixes.includes(notabene_asset.split("-")[1])
        ).toBeTruthy();
      }
    });

    test("check if sufix matches notabene_network", () => {
      const netSufix = notabene_asset.split("-")[1];
      if (netSufix && netSufix != "TEST") {
        const network = networks.filter(
          (n) => n.notabene_asset_sufix === netSufix
        );
        expect(asset.notabene_network).toEqual(network[0].notabene_network);
      }
    });
  });
});
