# Notabene Digital Asset Registry

## Description

This repo contains the definitions of the digital assets supported by Notabene and their corresponding mappings to other systems.

## Asset file format

### Notabene Fields

| Field                | Description                                           |
| -------------------- | ----------------------------------------------------- |
| asset_type           | Asset Type                                            |
| notabene_asset       | Notabene Digital Asset Identifier                     |
| notabene_description | Description of the asset                              |
| decimals             | Decimals of the asset                                 |
| coingecko_id         | Coingecko identifier                                  |
| coinmarketcap_id     | Coinmerketcap identifier                              |
| notabene_network     | Blockchain or network where the asset is instantiated |

### Elliptic Fields

| Field               | Description                    |
| ------------------- | ------------------------------ |
| elliptic_asset      | Elliptic Asset Identifier      |
| elliptic_blockchain | Elliptic Blockchain Identifier |
| elliptic_token      | Elliptic Token Identifier      |

### TRM Labs Fields

| Field         | Description |
| ------------- | ----------- |
| trmlabs_asset |             |
| trmlabs_chain |             |

### Chainalysis Fields

| Field               | Description |
| ------------------- | ----------- |
| chainalysis_asset   |             |
| chainalysis_network |             |

### Coinfirm Fields

| Field               | Description |
| ------------------- | ----------- |
| coinfirm_asset_type |             |

### Crystal Fields

| Field            | Description |
| ---------------- | ----------- |
| crystal_id       |             |
| crystal_currency |             |

## Contributing

Feel free to create a MR if you want to add new assets or found an error in the current ones

## Authors and acknowledgment

This repo is maintainted by the Notabene engeneering team.

## License

TBD
