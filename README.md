# RollCheck

A Hindi and English EPIC lookup for the Jharkhand SIR final roll published on 29 December 2026. It covers Jamshedpur West (AC 49) and Ichagarh (AC 50). The site distinguishes listed and deleted entries. For current registration, check [ECI electoral search](https://electoralsearch.eci.gov.in/).

## Deploy from GitHub

Run the repository as a Node.js web service on a VPS with Node.js 22 or newer. The site uses a server endpoint for every search. GitHub Pages cannot run that endpoint.

1. Clone the repository to the server. Keep the checkout outside the public web root.
2. Using SFTP or SSH, transfer the three files below from the original computer's `RollCheck/private/` directory into a private server directory such as `/var/lib/rollcheck`.
   - `roll.bin`
   - `stations.json`
   - `manifest.json`
3. Separately transfer `RollCheck/private/roll.key` to `/etc/rollcheck/roll.key` and restrict access to the service account. Alternatively, set `ROLL_KEY` using a hosting secret manager. Keep the original key paired with its index.
4. Configure the service environment and run the following from the repository root. No npm dependencies or build step are required.

```sh
export ROLL_DATA_DIR=/var/lib/rollcheck
export ROLL_KEY_FILE=/etc/rollcheck/roll.key
npm test
npm start
```

5. Proxy your HTTPS domain to `127.0.0.1:3000`. The service accepts `PORT` and `HOST` overrides. Check `/healthz` for a ready response before sharing your domain. Set `TRUST_PROXY=1` only behind a trusted local proxy that overwrites the forwarded client address.

The [VPS guide](RollCheck/DEPLOY.md) also covers the original ZIP installation. If using its systemd example with a Git clone at `/opt/rollcheck`, set `WorkingDirectory=/opt/rollcheck/RollCheck`, `ExecStart=/usr/bin/node /opt/rollcheck/RollCheck/server.mjs`, and `Environment=ROLL_DATA_DIR=/var/lib/rollcheck`.

## Data and privacy

The repository excludes the PDFs, extraction tools, key, index and reports. A clone requires the private files before it can serve searches. On the original computer, `npm test` and `npm start` use the existing `RollCheck/private/` directory by default.

Publish only the Node service. Keep request bodies out of logs and leave the private directory inaccessible to web visitors. The source PDFs were read using OCR, so a missed match cannot establish that a voter was removed.
