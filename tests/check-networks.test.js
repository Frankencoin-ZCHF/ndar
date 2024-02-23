describe("networks", () => {
  ("use strict");
  const fs = require("fs");
  const networks = JSON.parse(fs.readFileSync("networks_build.json"));

  test("unique notabene_network", () => {
    const nb_networks = networks.map((n) => n.notabene_network);
    expect(
      nb_networks.filter((a, i) => nb_networks.indexOf(a) !== i)
    ).toStrictEqual([]);
  });

  test("unique caip2", () => {
    const nb_caips = networks.map((n) => n.caip2);
    expect(nb_caips.filter((a, i) => nb_caips.indexOf(a) !== i)).toStrictEqual(
      []
    );
  });

  test("unique notabene_asset_sufix", () => {
    const allowedDuplicateSufixes = ["TEST"];
    const nb_sufixes = networks
      .filter((n) => n.notabene_asset_sufix != undefined)
      .map((n) => n.notabene_asset_sufix);
    expect(
      nb_sufixes.filter(
        (a, i) =>
          !allowedDuplicateSufixes.includes(a) && nb_sufixes.indexOf(a) !== i
      )
    ).toStrictEqual([]);
  });

  //Iterate for each network
  describe.each(
    networks.map((n) => {
      return {
        caip2: n.caip2,
        notabene_network: n.notabene_network,
      };
    })
  )("Network: $notabene_network", ({ notabene_network, caip2 }) => {
    if (caip2) {
      test("Follows CAIP19 format (regex)", () => {
        expect(caip2).toMatch(/^[-a-z0-9]{3,8}:[-_a-zA-Z0-9]{1,32}$/);
      });
    }
  });
});
