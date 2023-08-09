"use strict";
const fs = require("fs");

const NOTABENE_NETWORKS = "notabene_networks";

const networks = [];

const coinsFiles = fs.readdirSync(NOTABENE_NETWORKS);
coinsFiles.forEach((file) => {
  let rawdata = fs.readFileSync(NOTABENE_NETWORKS + "/" + file);
  let coin = JSON.parse(rawdata);
  networks.push(coin);
});

fs.writeFileSync("networks_build.json", JSON.stringify(networks, null, 2));
