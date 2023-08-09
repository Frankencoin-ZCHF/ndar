"use strict";

const fs = require("fs");

let rawdata = fs.readFileSync("coins.json");
let coins = JSON.parse(rawdata);
coins.forEach((coin) => {
  const filename = coin.notabene_asset;
  //Delete empty fields
  Object.keys(coin).forEach((f) => {
    if (coin[f] == "") {
      delete coin[f];
    }
  });

  fs.writeFileSync(
    "notabene_assets/" + filename + ".json",
    JSON.stringify(coin, null, 2)
  );
});
