# RollCheck for a Node.js VPS

This package searches the Jharkhand SIR final roll dated 29 December 2026 for Jamshedpur West (AC 49) and Ichagarh (AC 50). It uses the existing roll index, so the VPS needs no PDFs, Python, OCR libraries or npm dependencies. Use a supported Node.js release, version 22 or newer.

## Files to transfer

1. Transfer `RollCheck-VPS.zip` to the VPS over SSH or SFTP.
2. Transfer `RollCheck/private/roll.key` separately over a private channel. Keep this key private. The ZIP deliberately omits it. The app will fail to start if the key does not match.
3. Keep the original PDFs and all extraction files on your computer. Do not publish the ZIP, private folder, key or development directory. Share only the live HTTPS website address.

The following commands assume the ZIP and key are in the home directory of a non-root Linux administrator. They assume a fresh installation with systemd, Caddy, unzip and Node installed. Use a dedicated domain or subdomain pointed at the VPS. Allow inbound HTTPS and HTTP for certificate management. Keep port 3000 private.

## Run the service

```sh
command -v node
node --version
sudo useradd --system --user-group --no-create-home --shell /usr/sbin/nologin rollcheck
sudo install -d -o root -g rollcheck -m 0750 /opt/rollcheck /etc/rollcheck
sudo unzip -q "$HOME/RollCheck-VPS.zip" -d /opt/rollcheck
sudo chown -R root:rollcheck /opt/rollcheck
sudo chmod -R u=rwX,g=rX,o= /opt/rollcheck
sudo install -m 0640 -o root -g rollcheck "$HOME/roll.key" /etc/rollcheck/roll.key
sudo -u rollcheck env ROLL_KEY_FILE=/etc/rollcheck/roll.key /usr/bin/node /opt/rollcheck/test.mjs
sudo install -m 0644 /opt/rollcheck/deploy/rollcheck.service /etc/systemd/system/rollcheck.service
sudo systemctl daemon-reload
sudo systemctl enable --now rollcheck
curl --fail http://127.0.0.1:3000/healthz
```

If Node is installed outside `/usr/bin/node`, update the test command and the unit's ExecStart path before installing it. Use a system installation readable by the service user. Once verified, remove the extra staging copy of the key from your home directory.

## Public HTTPS address

Edit the domain in `deploy/Caddyfile.example` and add that site block to your existing Caddy configuration. Preserve any other sites. The example assumes Caddy directly receives internet traffic on this VPS. If a load balancer or CDN is also in front, configure the trusted client address at the proxy before launch.

```sh
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Open your domain over HTTPS from a phone. Confirm the English and Hindi searches, then share the homepage address. Never add an EPIC number to a URL. See [Caddy's reverse proxy guide](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy) and [automatic HTTPS guide](https://caddyserver.com/docs/automatic-https).

## Running without systemd

Unzip the package in a private directory. Set `ROLL_KEY_FILE` to the absolute path to the transferred key, or set `ROLL_KEY` using a hosting secret manager. Start with `node server.mjs`. The default listener is 127.0.0.1 on port 3000. Set `TRUST_PROXY=1` only when a trusted local proxy overwrites the forwarded client address. Use the Node service for every route. Never set a static web root to the application directory.

## What the lookup means

- The check covers 421 parts in AC 49 and 366 in AC 50. A listed card describes this publication only. For current registration, use [ECI electoral search](https://electoralsearch.eci.gov.in/).
- There are 577,264 printed cards, including 10,309 marked deleted. The 566,955 other cards match the active counts on all 787 cover pages. There are 569,902 distinct EPIC readings because some numbers occur twice. Where present, a listed entry appears first.
- OCR can still misread a letter or digit. 65 uncertain rows return a verification notice without booth details. A missing result cannot prove that a voter is unregistered. The site is an independent lookup and does not determine eligibility.
- The server receives the entire EPIC via an exact-match POST request. It uses an HMAC lookup key, numeric locations and status flags. The app stores no query history and sends no analytics. Do not enable request body logging, external session replay, caching or indexing of the API.
- Protect both the index and key. Anyone with an EPIC can check the public website. The single-process rate limit is 8 requests per minute and 45 per hour per client address, held in memory. It resets on restart. Use proxy-level abuse controls before opening to wider traffic. Ensure your publication is authorized.
- Startup checks the key and file digests. Run `node test.mjs` after any update with the same key settings. Keep the index, station list and manifest together as a single version.
