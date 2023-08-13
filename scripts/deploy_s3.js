const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const fs = require("fs");

const client = new S3Client({ region: "eu-central-1" });
const inputC = {
  Body: fs.readFileSync("coins_build.json"),
  Bucket: "notabene-coins",
  Key: "coins.json",
  ContentType: "application/json",
};
const commandC = new PutObjectCommand(inputC);
client
  .send(commandC)
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

const inputN = {
  Body: fs.readFileSync("networks_build.json"),
  Bucket: "notabene-coins",
  Key: "networks.json",
  ContentType: "application/json",
};
const commandN = new PutObjectCommand(inputN);
client
  .send(commandN)
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
