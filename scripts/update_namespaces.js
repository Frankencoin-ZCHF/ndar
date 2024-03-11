"use strict";
const fs = require("fs");
const coins = JSON.parse(fs.readFileSync("coins_build.json"));
const networks = JSON.parse(fs.readFileSync("networks_build.json"));

const namespaces = {};
//Iterate for each coin
coins.forEach((c) => {
  try {
    const [caip2, rest] = c.asset_type.split("/");
    const namespace = rest.split(":")[0];
    if (!namespaces[c.notabene_network]) {
      namespaces[c.notabene_network] = {};
      namespaces[c.notabene_network].caip2 = caip2;
      namespaces[c.notabene_network].namespaces = [];
    }
    if (
      !["slip44", "native"].includes(namespace) &&
      !namespaces[c.notabene_network].namespaces.includes(namespace)
    ) {
      namespaces[c.notabene_network].namespaces.push(namespace);
    }
    if (namespaces[c.notabene_network].namespaces.length === 0)
      delete namespaces[c.notabene_network];
  } catch (e) {
    console.log("ERROR on coin: " + c.notabene_asset + ": " + c.asset_type);
  }
});

//console.log(JSON.stringify(namespaces, null, 2));
Object.keys(namespaces).forEach((n) => {
  const networkData = JSON.parse(
    fs.readFileSync("notabene_networks/" + n + ".json")
  );
  networkData.caip19_asset_namespaces = namespaces[n].namespaces;
  fs.writeFileSync(
    "notabene_networks/" + n + ".json",
    JSON.stringify(networkData, null, 2)
  );
});
