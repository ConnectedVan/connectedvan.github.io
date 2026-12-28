---
sidebar_position: 2
title: Entities, Controls & Features
description: Detailed reference for all Teltonika RutOS Manager entities, custom-card attributes, firmware updates, Wi-Fi client mode, SIM/eSIM, GPS Home Zone, VPNs, and live network clients.
---

This page documents every entity group automatically created by **Teltonika RutOS Manager**. Entities are strictly auto-discovered based on your router's hardware and active configuration, so routers without cellular modems, GPS, Wi-Fi, or VPN tunnels never generate clutter.

---

## System & Firmware Updates

| Entity | Domain | Description & Key Attributes |
| :--- | :--- | :--- |
| **System CPU Usage** | `sensor` | Live CPU load percentage (`%`) |
| **System Memory Usage** | `sensor` | RAM usage percentage (`%`) |
| **System Flash Usage** | `sensor` | Flash storage usage percentage (`%`) |
| **System Uptime** | `sensor` | Jitter-stabilized router boot timestamp (minute-floored, 90 s tolerance to prevent Logbook spam) |
| **System Reboot Router** | `button` | Gracefully reboots the router |
| **System Firmware** | `update` | Native HA firmware update entity (`channel`, `stable_version`, `latest_version_available`, `release_date`, `download_status`, `download_percent`) |

### One-Click Firmware Updates from the HA Updates Screen

You can install RutOS firmware updates directly from **Settings → System → Updates** in Home Assistant (as well as from the router's Device page):

1. Click **Install** on **System Firmware**.
2. The integration runs the complete RutOS pipeline automatically: **FOTA Download (0–85%) → Image Verification (90%) → Upgrade keeping settings (95%)**.
3. While the router flashes and reboots (~3 minutes), the entity stays **Installing (98%)** so Home Assistant does not falsely show *Update available* again.
4. As soon as the router comes back online, the integration refreshes firmware metadata, updates the Device Info firmware version, and transitions cleanly to **Up-to-date**.

---

## Multi-WAN Failover & WAN Interfaces

All WAN and Failover entities automatically adopt the exact interface names configured in your RutOS WebUI.

| Entity | Domain | Description & Key Attributes |
| :--- | :--- | :--- |
| **Failover Active WAN** | `sensor` | Currently active outbound WAN (`interface`, `online_wans`, `standby_wans`, `offline_wans`) |
| **Failover Primary WAN** | `select` | Dropdown to promote any configured WAN interface to Priority #1 |
| **Failover `<n>` - `<name>`** | `switch` | Enables/disables an interface inside Multi-WAN Failover (`priority`, `interface`, `metric`, `network_type`, `band`) |
| **Failover `<n>` - `<name>` Status** | `sensor` | Live tracking status: `online`, `standby`, `offline` (failover ON, link down), `disabled` (failover OFF), or `Unknown` (dynamic Wi-Fi interface removed) (`priority`, `interface`, `metric`, `raw_status`, `score`, `lost`, `band`) |
| **WAN `<name>`** | `switch` | Enables/disables the underlying WAN or mobile interface |
| **WAN `<name>` Status** | `sensor` | Interface link state (`up` / `down`) |
| **WAN `<name>` IP Address** | `sensor` | IPv4 address (`interface`, `gateway`, `dns_servers`, `ipv6_address`) |
| **WAN `<name>` Protocol** | `sensor` | Interface protocol (`dhcp`, `static`, `wwan`, etc.) |
| **WAN `<name>` Connected Since** | `sensor` | Jitter-stabilized link start timestamp |

---

## Wi-Fi Client (Dual-Band & Single-Band Catcher)

Built for connecting to campground, marina, or public Wi-Fi hotspots directly from Home Assistant:

| Entity | Domain | Description & Key Attributes |
| :--- | :--- | :--- |
| **Wi-Fi Scan Networks** | `button` | Scans all detected radios (2.4 GHz + 5 GHz), excluding SSIDs in your ignore list |
| **Wi-Fi Available Networks** | `select` | Scanned SSID dropdown (`networks_count`, `networks` list with `ssid`, `signal`, `bands`, `encryption` for custom cards) |
| **Wi-Fi Network Password** | `text` | Masked (`••••••••`), **RAM-only** password box, wiped automatically after connect and never stored in HA state or Recorder history |
| **Wi-Fi Connect to Selected Network** | `button` | Connects cleanly on all detected bands (5 GHz first, then 2.4 GHz) and auto-enables Multi-WAN Failover on the new interfaces |
| **Wi-Fi Disconnect** | `button` | Disables all saved Wi-Fi client (STA) interfaces |
| **Wi-Fi Forget Network** | `button` | Deletes all saved Wi-Fi client (STA) entries and auto-created `wifi*` interfaces |
| **Wi-Fi Client Status** | `sensor` | `Connected`, `Connecting`, `Disconnected`, or `Error` (`interfaces` per-radio details) |
| **Wi-Fi Client Network Name** | `sensor` | Connected SSID (`bssid`, `channel`, `channels`, `encryption`) |
| **Wi-Fi Client Signal** | `sensor` | Strongest active client signal in `dBm` (`per_band` when dual-band) |
| **Wi-Fi Client Link Speed** | `sensor` | Highest active client link speed in `Mbit/s` (`per_band` when dual-band) |
| **Wi-Fi Client Band** | `sensor` | `2.4 GHz`, `5 GHz`, or `2.4 + 5 GHz` (`per_band` details when dual-band) |
| **Wi-Fi Client Captive Portal Detected** | `binary_sensor` | Turns ON when upstream HTTP traffic redirects to a hotspot login page |
| **Wi-Fi Client Captive Portal URL** | `sensor` | Captured login portal URL (or `None`) |

### Dynamic Band-Bound `Wi-Fi 5 GHz` / `Wi-Fi 2.4 GHz` Entities

Auto-created RutOS client WANs (`wifi1`, `wifi2`) are automatically labeled **`Wi-Fi 5 GHz`** and **`Wi-Fi 2.4 GHz`** across WAN and Failover entities (while still respecting any custom name you manually assign in RutOS WebUI).

Each entity dynamically tracks whichever live STA interface currently runs on that frequency band. When you forget a dual-band network and later connect to a **2.4 GHz-only** network (which RutOS puts on `wifi1`), **`Wi-Fi 2.4 GHz`** automatically lights up while **`Wi-Fi 5 GHz`** stays cleanly `Off` / `Unknown` without reloading. Dedicated Wi-Fi Catcher routers also keep their Wi-Fi client controls available after a restart even when zero Wi-Fi networks are currently saved.

---

## Wi-Fi Access Points & Live Connected Clients

| Entity | Domain | Description & Key Attributes |
| :--- | :--- | :--- |
| **Wi-Fi AP `<ssid>` (`<band>`)** | `switch` | Enables/disables an individual AP interface (`ssid`, `band`, `interface`) |
| **Wi-Fi AP `<ssid>` (`<band>`) Clients** | `sensor` | Live connected client count on that AP from `assoclist` (`ssid`, `band`, `interface`, `clients` list with `hostname`, `ip`, `mac`, `signal`) |
| **Network Clients Count** | `sensor` | Combined live **Wi-Fi AP clients + active wired LAN neighbors** (`/ip_neighbors/ipv4/status`), excluding stale DHCP leases, disconnected Wi-Fi MACs, and upstream WAN gateways (`wifi_count`, `wired_count`, `dhcp_leases_count`, `live_detection`, `clients`) |

---

## Cellular, Multi-SIM, eSIM & Data Limits

Created automatically on cellular Teltonika routers (RUTM, RUTX, RUTC, RUT, TRB):

| Entity | Domain | Description & Key Attributes |
| :--- | :--- | :--- |
| **Cellular Active SIM** | `select` | Switch active SIM slot immediately **without** changing boot Primary SIM (labeled with WebUI interface names) |
| **Cellular Active SIM** | `sensor` | Active SIM WebUI interface name (`slot`, `sim_id`, `modem_id`, `apn`) |
| **Cellular Primary SIM** | `select` | Boot default SIM / eSIM slot (labeled with WebUI interface names) |
| **Cellular eSIM Profile** | `select` | Lists and activates installed eSIM profiles on eSIM-capable routers |
| **Cellular Deny Roaming `<name>`** | `switch` | Per-SIM roaming lock matching RutOS WebUI's *Deny data roaming* (`sim_id`) |
| **Cellular Reboot Modem** | `button` | Reboots the cellular modem without rebooting the router |
| **Cellular Roaming** | `binary_sensor` | ON when registered on a roaming network (`operator`, `operator_state`) |
| **Cellular Mobile Data Connected** | `binary_sensor` | ON when mobile data session is connected |
| **Cellular Network Registration / Type / Operator / Band** | `sensor` | Live registration state, RAT (`4G`/`5G`), carrier, and frequency band (`carrier_aggregation`) |
| **Cellular Signal Quality / RSRP / RSRQ / RSSI / SINR** | `sensor` | RF signal metrics (`cell_<n>_<metric>` secondary CA cells) |
| **Cellular Modem Temperature** | `sensor` | Modem temperature in `°C` |
| **Cellular Download / Upload Speed** | `sensor` | Live cellular throughput in `Mbit/s` |
| **Cellular Data Used Today / Yesterday / This Month / Last Month** | `sensor` | Total cellular data (`received_mb`, `sent_mb`) |

### Per-SIM Data Limits

Created automatically for every **enabled** data limit configured in RutOS:

| Entity | Domain | Description & Key Attributes |
| :--- | :--- | :--- |
| **Cellular Data Limit `<name>`** | `sensor` | Configured quota in `MiB` |
| **Cellular Data Used `<name>`** | `sensor` | Data consumed in `MiB` |
| **Cellular Data Limit Used `<name>`** | `sensor` | Percentage of quota used (`remaining_mib`, `period`, `interface`) |
| **Cellular Data Limit Renewal `<name>`** | `sensor` | Timestamp of next scheduled counter reset |
| **Cellular Data Limit Reached `<name>`** | `binary_sensor` | ON when usage meets or exceeds the configured limit |
| **Cellular Data Limit Reset `<name>`** | `button` | Resets the router's data limit usage counter for that interface |

---

## GPS & Mobile Home Zone

Created automatically on GPS-equipped routers:

| Entity | Domain | Description & Key Attributes |
| :--- | :--- | :--- |
| **GPS Location** | `device_tracker` | Plots the router on Home Assistant's Map (`fix_live`, `altitude_m`, `satellites`) |
| **GPS Enabled** | `switch` | Enables or disables the router's GNSS/GPS service (`Services → GPS → General`) for power saving or privacy |
| **GPS Fix Status** | `sensor` | Validated fix state (`Fix`, `2D Fix`, `3D Fix`, or `No Fix`). Requires `>= 3` satellites, drops immediately to `No Fix` when GNSS is disabled, and detects lost signal after **3 consecutive polls with an unchanged fix timestamp** or a **30 s timeout** |
| **GPS Auto-Update Home Zone** | `switch` | OFF by default. When ON, updates Home Assistant's Home Zone (`latitude`, `longitude`, and `elevation` rounded to 10 m) whenever you move `>= 100 m` or elevation shifts `>= 20 m` (`ha_home_latitude`, `ha_home_longitude`, `ha_home_elevation_m`) |
| **GPS Distance from Home Base** | `sensor` | Great-circle distance in `km` from your configured Home Base (`home_base_latitude`, `home_base_longitude`, `home_base_source`) |
| **GPS Latitude / Longitude / Altitude / Accuracy / Heading / Satellites / Speed** | `sensor` | Individual GPS telemetry sensors |

### Notes on GPS Auto-Update Home Zone

- **Home Zone radius:** Updating Home Zone via `homeassistant.set_location` moves the center coordinates and elevation without changing your configured Home Zone radius.
- **Brief `Away` → `Home` transitions:** When the vehicle moves more than 100 m outside the previous Home Zone, Home Assistant marks `GPS Location` as `Away` on that poll, updates `zone.home` right afterward, and returns to `Home` on the next poll (15–30 s later). This is normal Home Assistant behavior.
- **UI vs. YAML elevation:** Setting a default location/elevation in **Settings → System → General** works cleanly with dynamic updates. Do **not** hardcode `latitude:`, `longitude:`, or `elevation:` inside `configuration.yaml`, as YAML locks those fields against `homeassistant.set_location`.

---

## Multi-Protocol VPN & Firewall

### Supported VPN Protocols (6 Total)

Entities are created **only** for VPN instances configured on your router (unconfigured protocols create zero entities and are never polled):

| Protocol | Entities Per Instance |
| :--- | :--- |
| **WireGuard** | `WireGuard <id>` (`switch`), `WireGuard <id> Status` (`sensor`: `up`/`down` + `rx_mb`, `tx_mb`, `ip_address`, `latest_handshake`, `endpoint`), `WireGuard <id> Reconnect` (`button`) |
| **OpenVPN**, **Tailscale**, **IPsec**, **SSTP**, **ZeroTier** | `<Protocol> <name>` (`switch`), `<Protocol> <name> Status` (`sensor`: `up`/`down`/`connecting` + `protocol`, `instance_id`, `raw_status`, `ip_address`, `rx_mb`, `tx_mb`, `clients_connected`, `peers_online`, `peers_total`, `version`), `<Protocol> <name> Reconnect` (`button`) |

### Firewall

- **Firewall Port Forward `<name>`** (`switch`): Toggles port forwarding rules (`proto`, `src_dport`, `dest_ip`, `dest_port`).
- **Firewall Rule `<name>`** (`switch`): Toggles traffic rules (`src`, `dest`, `proto`, `dest_port`, `target`). Built-in OpenWrt system rules (`Allow-*`) are created **disabled by default** to keep the Device page clean.

---

## SMS & `SMS Notify`

To keep personal messages, phone numbers, and one-time verification codes out of Home Assistant's state machine and Recorder database, SMS text is never exposed in sensor states or attributes. Use the admin-only [`teltonika_rutos.get_sms_messages`](./actions-automations-faq.md#service-actions) action (or the bundled [SMS Inbox custom card](./dashboard-cards.mdx#8-sms-inbox-customrutos-sms-card)) to read messages on demand.

| Entity | Domain | Description & Key Attributes |
| :--- | :--- | :--- |
| **SMS Count** | `sensor` | Number of messages stored on the modem (`message_ids`, `latest_id`, `latest_date`, `latest_modem`) |
| **SMS Outgoing Modem** | `select` | Selects which modem sends outgoing SMS on multi-modem routers |
| **SMS Delete All** | `button` | Clears every stored SMS on the router modem |
| **SMS Notify `<Name>`** | `notify` | Created for each recipient listed in **Options → SMS notify recipients** (usable with standard `notify.send_message`) |
