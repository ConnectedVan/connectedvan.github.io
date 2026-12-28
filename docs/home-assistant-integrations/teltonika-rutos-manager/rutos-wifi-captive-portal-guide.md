---
sidebar_position: 4
title: Wi-Fi Catcher & Captive Portal Setup
description: Step-by-step RutOS 7.x router configuration guide for reliable Wi-Fi Client (catcher) operation, Captive Portal login behind single or dual Teltonika routers, and Wi-Fi throughput tuning.
---

Public Wi-Fi hotspots at campgrounds, marinas, cafes, and hotels frequently require signing in through a **Captive Portal** (a local login or terms-and-conditions page). While a phone connected directly to the hotspot opens these portals automatically, routing through one or two Teltonika routers adds NAT, DNS caching, and Multi-WAN Failover layers that can silently block the login page unless RutOS is configured properly.

This guide walks through the exact **RutOS 7.x WebUI** settings required for reliable Wi-Fi Catcher and Captive Portal operation in both **single-router** and **dual-router (Main Router + dedicated Wi-Fi Catcher)** setups.

---

## Typical Dual-Router Architecture

```text
[ Public Hotspot / Campground Wi-Fi ]
                 │  (Wi-Fi STA: 5 GHz / 2.4 GHz)
                 ▼
  ┌──────────────────────────────┐
  │   Wi-Fi Catcher (e.g. RUTM10)│  LAN: 192.168.2.1/24
  └──────────────┬───────────────┘
                 │  (Ethernet to Main Router WAN port)
                 ▼
  ┌──────────────────────────────┐
  │   Main Router (e.g. RUTM50)  │  WAN: DHCP (192.168.2.x, metric 1)
  │   + Cellular / Starlink WANs │  LAN: 192.168.1.1/24
  └──────────────┬───────────────┘
                 │  (Local Van Wi-Fi AP / LAN)
                 ▼
    [ Phones, Laptops, Home Assistant ]
```

*Using a single Teltonika router as both main router and Wi-Fi Client? Apply every setting below on that router.*

---

## Step 1: Configure DNS Settings (Both Routers)

Captive portals intercept DNS lookups and redirect domains to a **private IP address** (such as `10.x.x.x`, `172.16.x.x`, or `192.168.x.x`) hosted on the hotspot's local gateway. Default OpenWrt/RutOS security filters often block those responses.

### 1.1 Clear Custom DNS on the Wi-Fi Catcher WAN Interface

1. Open **Network → WAN** in the RutOS WebUI and edit your Wi-Fi Catcher WAN interface (on the Main Router, this is the Ethernet WAN connected to the Catcher; on the Catcher, this is your Wi-Fi client WAN).
2. Switch to the **Advanced Settings** tab:
   - **Use default gateway:** **ON**
   - **Use gateway metric:** set the lowest metric for your highest-priority interface (for example, `1` for Wi-Fi Catcher, `2` for Starlink, `3` for Cellular).
   - **Use custom DNS servers:** leave **blank** so the interface inherits DNS from the hotspot's DHCP server.
3. Click **Save & Apply**.

### 1.2 Adjust DNS Forwarding Rules (Apply on BOTH Routers)

1. Go to **Network → DNS**.
2. Under **General Settings**:
   - Leave global **DNS servers** blank (do not force `1.1.1.1` or `8.8.8.8` here, or hotspot portal domains will fail to resolve).
   - Confirm **Inherited DNS servers** shows your Wi-Fi Catcher gateway (e.g., `192.168.2.1`) first in the list.
3. Switch to the **Advanced Settings** tab and set:
   - **DNS strict order:** **ON** *(forces `dnsmasq` to query the highest-priority WAN's inherited DNS first instead of racing a Cellular DNS server like `8.8.8.8`)*
   - **Filter private:** **OFF** *(allows private-range lookups to pass upstream to the hotspot DNS)*
   - **Rebind protection** *(under General or Advanced Settings depending on RutOS version)*: **OFF** *(prevents RutOS from silently dropping hotspot DNS answers that point to private `10.x.x.x` / `192.168.x.x` portal IPs)*
4. Click **Save & Apply**.

---

## Step 2: Disable Flow Offloading (Both Routers)

1. Go to **Network → Firewall → General Settings**.
2. Set both options to **OFF**:
   - **Software flow offloading:** **OFF**
   - **Hardware flow offloading:** **OFF**
3. Click **Save & Apply**.

**Why this matters:** Flow offloading bypasses the Linux netfilter/NAT connection tracker after initial packets. While great on a static home fiber line, it frequently breaks HTTP captive portal interception, causes half-loaded login pages with unclickable buttons, and can interfere with `mwan3` policy routing in Multi-WAN setups.

---

## Step 3: Verify Multi-WAN Failover Policy (Main Router)

When a Wi-Fi hotspot is waiting for you to click "Accept", pings to `1.1.1.1` and `8.8.8.8` are blocked, so RutOS Failover (`mwan3`) marks the Wi-Fi Catcher WAN as **offline**.

1. Go to **Network → Failover**.
2. Check that your Wi-Fi Catcher WAN is **Priority #1** (lowest metric).
3. Ensure your failover policy falls back cleanly to the main routing table (`last_resort: default` in RutOS default `mwan_default` policy) so that when Cellular/Starlink Failover is paused during portal login, your browser still reaches the Wi-Fi Catcher gateway (`metric 1`) instead of getting a "No route / Unreachable" error.

---

## Step 4: Signing In to a Captive Portal from Home Assistant

Once your routers are configured, use this workflow whenever you arrive at a hotspot with a login screen:

1. **Join the hotspot** using the bundled [Wi-Fi Catcher card](./dashboard-cards.mdx#2-wi-fi-catcher-customrutos-wifi-client-card) (or `teltonika_rutos.wifi_connect`). The integration automatically enables **Redirect captive portal** on the newly created Wi-Fi client interface.
2. **Pause backup WANs while signing in:** If the **Captive Portal Detected** banner appears (or the Wi-Fi link stays `offline` in Failover), open the **Internet & Multi-WAN** card and temporarily turn **OFF** your Cellular / Starlink **Failover** (or **WAN**) switches.
   - *Why:* As long as Cellular is `online` in Multi-WAN Failover, your phone or laptop routes all web traffic over Cellular instead of the Wi-Fi Catcher, so you will never hit the hotspot's login screen.
3. **Disable phone VPN / Private DNS temporarily (if needed):** If your phone or browser uses an active VPN, **Android Private DNS**, **iCloud Private Relay**, or browser **DNS-over-HTTPS (DoH)**, turn it off briefly so DNS requests go through the router to the hotspot.
4. **Open the login page:**
   - Tap **Login** on the Captive Portal banner in Home Assistant, **or**
   - Open a browser and navigate to a plain HTTP address such as `http://neverssl.com` or `http://captive.apple.com` to trigger the hotspot redirect.
5. **Re-enable Failover:** After completing the hotspot login, wait 10-15 seconds for the Wi-Fi Catcher status to switch to `online`, then turn Cellular / Starlink Failover back **ON**.

### Dual-Band Hotspots (5 GHz + 2.4 GHz)

Teltonika dual-band routers use **two separate physical radios**, each with its own MAC address. Many commercial hotspots (fast-food chains, hotels, campgrounds) track portal authentication **per MAC address**:

- If a portal page loads and then loses session or refuses to click "Connect", your Catcher may be switching between its 5 GHz and 2.4 GHz WANs mid-login.
- **Easy fix:** In the **Wi-Fi Catcher** card's **Band Priority** section, temporarily turn **OFF** the secondary band's **WAN** switch (for example, turn off `2.4 GHz` while keeping `5 GHz` on, or vice versa), complete the portal login on that single MAC address, and leave the unused band off for that hotspot (or authorize the second band separately if you need dual-band failover).

---

## Step 5: Troubleshooting Quick Reference

| Symptom | Most Likely Cause | Fix |
| :--- | :--- | :--- |
| Portal page never opens; browser loads normal internet over SIM | Cellular/Starlink is still active in Multi-WAN Failover | Temporarily toggle Cellular/Starlink Failover (or WAN) **OFF** while signing in |
| Portal domain fails to resolve (`DNS_PROBE_FINISHED_NXDOMAIN`) | Custom DNS (`1.1.1.1`/`8.8.8.8`), `Rebind protection` ON, `Filter private` ON, or phone Private DNS / DoH | Clear custom DNS on Catcher WAN, set `Rebind protection` OFF, `Filter private` OFF, `DNS strict order` ON on both routers, and pause phone Private DNS/VPN |
| Portal page loads, but "Connect / Accept" button does not respond | Flow Offloading ON, or Catcher hopping between 5 GHz and 2.4 GHz MACs | Turn Software & Hardware Flow Offloading **OFF** on both routers; turn off one band's WAN switch in the Wi-Fi Catcher card during login |
| Works when connected directly to Catcher Wi-Fi, fails on Main Router Wi-Fi | Main Router DNS (`Rebind protection` / `Filter private` / `strictorder`) or Flow Offloading not updated on Main Router | Apply Steps 1 and 2 on **both** the Catcher and the Main Router |
| `Captive Portal Detected` stays ON even after internet works | Secondary band (2.4 GHz or 5 GHz) is connected to the hotspot but not yet authenticated | Turn off the unauthenticated band's WAN switch in the Wi-Fi Catcher card, or wait one fast poll cycle (15 s) |
| Slow Wi-Fi download speed behind Catcher (while wired speed to Main Router is fast) | Local AP radio channel overlap or narrow channel width (`HT20` / `VHT40`) on Main Router | On the Main Router's 5 GHz AP (**Network → Wireless**), pick a non-overlapping non-DFS channel (`36-48`) separate from the Catcher's upstream channel and use `VHT80` where clean |
