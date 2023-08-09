"use strict";

const fs = require("fs");

let rawdata = fs.readFileSync("coins.json");
let coins = JSON.parse(rawdata);
coins.forEach((coin) => {
  const filename = coin.notabene_network;
  const networkData = {
    notabene_network: coin.notabene_network,
    notabene_asset_sufix: coin.notabene_asset.split("-")[1],
    chainalysis_network: coin.chainalysis_network,
    caip2: coin.asset_type.split("/")[0],
  };

  fs.writeFileSync(
    "notabene_networks/" + filename + ".json",
    JSON.stringify(networkData, null, 2)
  );
});
