describe("asset_type field", () => {
  ("use strict");
  const fs = require("fs");
  const coins = JSON.parse(fs.readFileSync("coins_build.json"));
  const networks = JSON.parse(fs.readFileSync("networks_build.json"));

  //Iterate for each coin
  describe.each(
    coins.map((c) => {
      return {
        notabene_asset: c.notabene_asset,
        asset: c,
      };
    })
  )("Coin: $notabene_asset", ({ notabene_asset, asset }) => {
    if (asset.asset_type) {
      test("Follows CAIP19 format (regex)", () => {
        expect(asset.asset_type).toMatch(
          /^[-a-z0-9]{3,8}:[-_a-zA-Z0-9]{1,32}\/[-a-z0-9]{3,8}:[-.%a-zA-Z0-9]{1,128}$/
        );
      });

      test("CAIP2 follows notabene_network's CAIP2", () => {
        const asset_caip2 = asset.asset_type.split("/")[0];
        const network = networks.filter(
          (n) => n.notabene_network === asset.notabene_network
        );
        expect(asset_caip2).toEqual(network[0].caip2);
      });

      test("CAIP19 asset_namespace is valid for network", () => {
        const namespace = asset.asset_type.split("/")[1].split(":")[0];
        const network = networks.filter(
          (n) => n.notabene_network === asset.notabene_network
        );
        const caip19_asset_namespaces = network[0].caip19_asset_namespaces;
        if (caip19_asset_namespaces) {
          const validNS = caip19_asset_namespaces.concat(["slip44", "native"]);
          expect(validNS).toContain(namespace);
        }
      });
    }
  });
});
