"use strict";
const fs = require("fs");

const NOTABENE_ASSETS = "notabene_assets";

const coins = [];

const coinsFiles = fs.readdirSync(NOTABENE_ASSETS);
coinsFiles.forEach((file) => {
  let rawdata = fs.readFileSync(NOTABENE_ASSETS + "/" + file);
  let coin = JSON.parse(rawdata);
  coins.push(coin);
});

fs.writeFileSync("coins_build.json", JSON.stringify(coins, null, 2));
