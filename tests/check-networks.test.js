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
});
