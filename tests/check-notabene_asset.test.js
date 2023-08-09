describe("notabene_asset field", () => {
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

    const networkPrefix = [
      "TEST",
      "ARB",
      "POLY",
      "OPT",
      "RON",
      "ETH",
      "BSC",
      "ZIL",
      "MVRX",
      "AVAX",
      "TRON",
      "SOL",
      "POLYZK",
      "ZKSYNC",
      "STELLAR",
      "FUSE",
      "FLOW",
      "FANT",
      "ROPSTEN",
      "RINKEBY",
      "GOERLI",
    ];

    test("check if - is prefix for supported networks", () => {
      if (notabene_asset.split("-")[1]) {
        expect(
          networkPrefix.includes(notabene_asset.split("-")[1])
        ).toBeTruthy();
      }
    });
  });
});
