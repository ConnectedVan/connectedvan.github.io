---
sidebar_position: 1
title: Teltonika RutOS Manager
description: Local-polling Home Assistant integration for Teltonika Networks RutOS 7.x routers with Multi-WAN Failover, dual-band Wi-Fi Client, SIM/eSIM, GPS Home Zone, SMS, 6 VPN protocols, Firewall, Firmware Updates, and 10 bundled Lovelace cards.
---

<img src="/img/teltonika-rutos-icon.svg" alt="Teltonika RutOS Manager Icon" width="96" />

**Teltonika RutOS Manager** (`teltonika_rutos`) is a local-polling Home Assistant custom integration for **Teltonika Networks routers running RutOS 7.x** (RUTM, RUTX, RUTC, RUT, and TRB series).

It is designed for both fixed installations and **mobile setups (campervans, RVs, boats)**, including multi-router architectures such as a primary cellular/GPS router paired with a dedicated Wi-Fi client "catcher" router.

- **GitHub Repository:** [ConnectedVan/ha-teltonika-rutos-manager](https://github.com/ConnectedVan/ha-teltonika-rutos-manager)
- **Issue Tracker:** [Report a bug or request a feature](https://github.com/ConnectedVan/ha-teltonika-rutos-manager/issues)
- **License:** MIT

---

## Key Features

- **Multi-WAN Failover & WAN Control:** Auto-discovers WAN and mobile interfaces using your exact RutOS WebUI names, priority-sorted Failover switches & status sensors, **Failover Primary WAN** selector, and `teltonika_rutos.set_failover_order` action.
- **Dual-Band Wi-Fi Client (Hotspot / Campground Catcher):** Scan nearby networks (with SSID ignore list), enter passwords in a **RAM-only masked field** (never written to HA history), auto-join 5 GHz + 2.4 GHz bands, dynamic band-bound `Wi-Fi 5 GHz` / `Wi-Fi 2.4 GHz` WAN & Failover entities, automatic Failover enable on join, and Captive Portal detection.
- **Live Connected Clients & Wi-Fi APs:** Toggle individual Wi-Fi Access Points, view **per-AP live connected clients** (`assoclist`), and track truly active **Wi-Fi + wired LAN clients** while excluding stale DHCP leases and upstream WAN gateways.
- **Cellular, Multi-SIM, eSIM & Data Limits:** Switch **Active SIM** without changing boot **Primary SIM**, activate **eSIM Profiles**, toggle **Deny Roaming** per SIM, monitor signal/CA metrics & live download/upload speed, track Today / Yesterday / Month / Last Month usage, and manage per-SIM Data Limits (quota, used, %, renewal date, reached alert, and counter reset).
- **GPS & Mobile Home Zone:** Map `device_tracker`, **GPS Enabled** (GNSS service) switch, fast lost-signal detection (3 identical fix-time polls or 30 s timeout), **GPS Auto-Update Home Zone** switch (syncs latitude, longitude, and 10 m-rounded elevation as you travel), and **GPS Distance from Home Base** sensor.
- **One-Click Firmware Updates:** Checks official RutOS FOTA releases (`stable` or `latest`) and runs **Download → Verify → Upgrade (keep settings)** directly from Home Assistant's **Settings → System → Updates** screen.
- **Multi-Protocol VPN & Firewall:** Auto-discovers switches, live status sensors, and Reconnect buttons for **WireGuard**, **OpenVPN**, **Tailscale**, **IPsec**, **SSTP**, and **ZeroTier** tunnels, plus Firewall Port Forward and Traffic Rule switches.
- **SMS Inbox, Actions & `SMS Notify`:** Privacy-safe `SMS Count` sensor (zero message text or phone numbers in HA states or Recorder), `teltonika_rutos_sms_received` event, Delete All button, admin-only `get_sms_messages`, `send_sms`, and `delete_sms` actions, and named `SMS Notify <Name>` entities for `notify.send_message`.
- **10 Bundled Lovelace Custom Cards:** Zero-setup custom card suite auto-registered directly inside Home Assistant with Visual Card Editors, native Light/Dark theming, and per-tile deep-linking ([try the live interactive demo](./dashboard-cards.mdx)).

---

## Requirements

| Requirement | Details |
| :--- | :--- |
| **Home Assistant** | `2024.10.0` or newer (`2026.3+` automatically loads the bundled local icon) |
| **Router Firmware** | Teltonika Networks **RutOS 7.x** with REST API (`/api`) enabled |
| **Network Access** | Local HTTPS or HTTP connectivity between Home Assistant and the router |
| **API Credentials** | Dedicated RutOS user account with API access (recommended over `admin`) |

---

## Recommended RutOS API User & Group Setup

Instead of using the router's `admin` account, create a dedicated API user in RutOS WebUI (**System → Administration → User Settings**):

### 1. Create an `api` Group

| Setting | Full Control *(Recommended)* | Read-Only Monitoring |
| :--- | :--- | :--- |
| **Hide sensitive information** | **ON** | **ON** |
| **Read action** | `Allow` → `All pages` | `Allow` → `All pages` |
| **Write action** | `Deny` → **User Settings**, **Access Control**, **Backup** | `Deny` → `All pages` |

- **Why keep `Hide sensitive information` ON:** The integration never needs to read your Wi-Fi passwords, VPN private keys, or router secrets. Leaving this ON protects your credentials with zero impact on functionality.
- **Why use a Write Deny list for full control:** Allowing all pages except **User Settings**, **Access Control**, and **Backup** gives Home Assistant full control over WAN, Failover, Wi-Fi, SIM/eSIM, Data Limits, SMS, VPNs, Firewall, Reboot, and Firmware updates while preventing password changes, user creation, or admin lockout.

### 2. Create the Dedicated User

1. Go to **System → Administration → User Settings → Users**.
2. Create a user (e.g., `homeassistant`) with a strong unique password and assign it to your `api` group.
3. Click **Save & Apply**.

---

## Installation

### Option 1: HACS / Marketplace *(Recommended)*

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ConnectedVan&repository=ha-teltonika-rutos-manager&category=integration)

Or add it manually in HACS:

1. Open **HACS** in Home Assistant.
2. Click the menu (**⋮**) in the top right → **Custom repositories**.
3. Add `https://github.com/ConnectedVan/ha-teltonika-rutos-manager` with category **Integration**.
4. Search for **Teltonika RutOS Manager** and click **Download**.
5. Restart Home Assistant.

### Option 2: Manual Installation

1. Download the latest release from [GitHub Releases](https://github.com/ConnectedVan/ha-teltonika-rutos-manager/releases).
2. Copy `custom_components/teltonika_rutos` into your Home Assistant `config/custom_components/` directory.
3. Restart Home Assistant.

---

## Initial Setup & Reconfiguration

After restarting Home Assistant, click the button below to launch the setup flow directly:

[![Open your Home Assistant instance and start setting up a new integration.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=teltonika_rutos)

Or add it manually:

1. Open **Settings → Devices & Services → Add Integration**.
2. Search for **Teltonika RutOS Manager**.
3. Enter your connection details:
   - **Host:** Router IP address or hostname (e.g., `192.168.1.1`). Uses HTTPS by default; prefix with `http://` (e.g., `http://192.168.1.1`) for plain HTTP.
   - **Username & Password:** Your dedicated RutOS API user credentials.
   - **Verify SSL certificate:** Leave **off** if the router uses its default self-signed certificate.

You can add **multiple Teltonika routers**: every entity uses Home Assistant's `has_entity_name` naming convention, so entity IDs cleanly prefix each router's device name without collisions.

### Updating IP or Password Later

- Click **⋮ → Reconfigure** on the router entry to update host, username, password (leave blank to keep existing), or SSL verification without losing entities or history.
- If the router rejects credentials (`401`), Home Assistant automatically prompts you to **Reauthenticate**.

---

## Configuration Options

Click **Configure** on any router entry in **Settings → Devices & Services → Teltonika RutOS Manager**:

| Option | Default | Description |
| :--- | :--- | :--- |
| **Fast poll interval** | `15 s` | WAN status, Failover, CPU/RAM/Flash, GPS, and Wi-Fi Client/AP live status (`5–300 s`). |
| **Medium poll interval** | `60 s` | Modem, SIM/eSIM, Data Limits/Usage, Wi-Fi config, VPNs, Firewall, and LAN clients (`10–600 s`). |
| **Slow poll interval** | `180 s` | SMS inbox and FOTA firmware checks (FOTA itself is throttled to every 30 min + immediately after reboot; `30–3600 s`). |
| **Captive portal probe URL** | `http://connectivitycheck.gstatic.com/generate_204` | URL expected to return HTTP `204` when online; redirects trigger Captive Portal detection. |
| **Wi-Fi scan ignore list** | *(empty)* | Comma- or semicolon-separated SSIDs to exclude from Wi-Fi scan results (e.g., your own van/home APs). |
| **Home Base latitude / longitude** | *(blank)* | Fixed reference point for **GPS Distance from Home Base**. Supports decimal degrees (`.` or `,`, `+/-`, `N/S/E/W`) and DMS/DDM (`° ' "` or `° ' ''`), e.g., `48.8566`, `-33.8688`, `48.8566° N`, or `48°51'24"N`. Leave blank to use HA's Home Zone. |
| **Firmware update channel** | `stable` | `stable` for official releases only, or `latest` to include newest/beta builds. |
| **SMS notify recipients** | *(empty)* | Comma- or semicolon-separated `Name: +15551234567` pairs creating native `notify.*` entities. |

---

## Next Steps

- Read [Entities, Controls & Features](./features-and-entities.md) for a detailed breakdown of every sensor, switch, selector, and custom-card attribute.
- Explore [Dashboard Cards & Live Demo](./dashboard-cards.mdx) to try all 10 bundled Lovelace custom cards interactively and copy ready-to-use YAML examples.
- Follow the [Wi-Fi Catcher & Captive Portal Setup](./rutos-wifi-captive-portal-guide.md) guide if you use public hotspots or a dual-router catcher architecture.
- Read [Actions, Automations & FAQ](./actions-automations-faq.md) for admin service action schemas, campervan automation examples, and troubleshooting.
