---
sidebar_position: 5
title: Actions, Automations & FAQ
description: Admin service action schemas, campervan automation examples, performance tuning, and troubleshooting FAQ for Teltonika RutOS Manager.
---

## Service Actions

Teltonika RutOS Manager registers five **admin-only** Home Assistant actions (`async_register_admin_service`, in addition to standard `notify.send_message` via **SMS Notify** entities).

When targeting a specific router via `device_id` or `host`, the integration strictly validates that the target router is loaded and raises a `ServiceValidationError` if it cannot be resolved, ensuring multi-router calls can never accidentally run on the wrong router.

| Action | Parameters | Description |
| :--- | :--- | :--- |
| `teltonika_rutos.get_sms_messages` | `limit` *(int, `0` = all)*, `device_id`, `host` | **Returns response:** fetches stored SMS messages (`count`, `messages` with `id`, `sender`, `date`, `message`, `modem_id`) without exposing SMS text in HA states or Recorder |
| `teltonika_rutos.send_sms` | `phone_number` *(required)*, `message` *(required)*, `device_id`, `modem_id`, `host` | Sends an SMS to any phone number via the router's cellular modem |
| `teltonika_rutos.delete_sms` | `sms_id` *(single or comma-separated)*, `delete_all` *(bool)*, `device_id`, `modem_id`, `host` | Deletes specific SMS IDs or clears the entire inbox |
| `teltonika_rutos.wifi_connect` | `ssid`, `password`, `device_id`, `host` | Connects the router in Wi-Fi client (STA) mode on all detected bands without storing the password in state history |
| `teltonika_rutos.set_failover_order` | `interfaces` *(required, comma-separated names or IDs)*, `device_id`, `host` | Reorders Multi-WAN Failover interface priorities (first entry becomes Priority 1) |

### Events

- **`teltonika_rutos_sms_received`:** Fired automatically whenever a new incoming SMS arrives on the router, including `sender`, `message`, `date`, `id`, and `host` in the event payload.

---

## Example Automations

### 1. Send an SMS Alert via `SMS Notify` When Failover Drops to Cellular

Add `Alice: +15551234567` in **Options → SMS notify recipients** to generate `notify.<router>_sms_notify_alice`, then use standard Home Assistant notifications:

```yaml
alias: Alert when router fails over to cellular
triggers:
  - trigger: state
    entity_id: sensor.router_failover_active_wan
conditions:
  - condition: template
    value_template: "{{ 'SIM' in states('sensor.router_failover_active_wan') }}"
actions:
  - action: notify.send_message
    target:
      entity_id: notify.router_sms_notify_alice
    data:
      message: "Router failed over to {{ states('sensor.router_failover_active_wan') }}."
```

### 2. Forward Incoming Router SMS to the Home Assistant Companion App

```yaml
alias: Forward incoming router SMS to phone
triggers:
  - trigger: event
    event_type: teltonika_rutos_sms_received
actions:
  - action: notify.mobile_app_my_phone
    data:
      title: "Router SMS from {{ trigger.event.data.sender }}"
      message: "{{ trigger.event.data.message }}"
```

### 3. Connect to a Campground Wi-Fi via Action

```yaml
action: teltonika_rutos.wifi_connect
data:
  device_id: <your_router_device_id>
  ssid: "Campground_WiFi"
  password: "secret-password"
```

### 4. Read Stored SMS Messages in a Script (`response_variable`)

```yaml
action: teltonika_rutos.get_sms_messages
data:
  device_id: <your_router_device_id>
  limit: 10
response_variable: sms_inbox
```

### 5. Promote Starlink or Wi-Fi Catcher to Priority #1

```yaml
action: teltonika_rutos.set_failover_order
data:
  device_id: <your_router_device_id>
  interfaces: "wan, wan2, mob1s3a1e1, mob1s1a1"
```

---

## Performance & Recorder Efficiency

- **Sequential polling (`Semaphore(1)`):** Requests to each router are strictly serialized so Teltonika's embedded web server is never overloaded.
- **Automatic endpoint skipping:** Disabling any entity in Home Assistant automatically stops polling its backing RutOS API endpoint once no enabled entity depends on it.
- **Post-action fast-boost polling:** Toggling WANs, switching SIMs, or connecting to Wi-Fi triggers a short (~25 s) fast-polling burst for immediate UI feedback without increasing baseline load.
- **Zero Recorder bloat:** Fast-ticking counters (uptime seconds, failover age seconds, per-minute GPS fix timestamps) are intentionally omitted or stabilized to keep your Home Assistant database compact.

---

## Frequently Asked Questions

### Why does my dual-band Wi-Fi Catcher show two MAC addresses on the campground router?

Teltonika dual-band routers use separate physical radio chips for 2.4 GHz (`radio0`) and 5 GHz (`radio1`). In client (STA) mode, each radio establishes its own independent virtual WAN interface with its own MAC and IP, which is what allows RutOS to run simultaneous dual-band Multi-WAN Failover between 5 GHz and 2.4 GHz.

### Why do `Failover 1 - Wi-Fi 5 GHz Status` / `Wi-Fi 2.4 GHz Status` show `Unknown` after pressing Wi-Fi Forget?

When you forget a Wi-Fi network, RutOS deletes the dynamic `wifi1` / `wifi2` interfaces completely. Returning `Unknown` cleanly distinguishes a non-existent Wi-Fi client interface from an existing interface whose Failover switch is turned `disabled` or whose link is `offline`.

### Why does a newly connected Wi-Fi device briefly show `ip: null` in `Network Clients Count`?

Wireless `assoclist` polls on the **fast** interval (~15 s), while DHCP leases and IP neighbors poll on the **medium** interval (~60 s). A brand-new MAC address appears within 15 s and automatically fills in its hostname and IPv4 address on the next medium poll (including static-IP IoT devices via `/ip_neighbors/ipv4/status`).

### Why does `GPS Distance from Home Base` stay `0.00 km` when `GPS Auto-Update Home Zone` is ON?

If **Home Base latitude** and **Home Base longitude** are left blank in Options, the sensor falls back to Home Assistant's Home Zone (`home_base_source: home_zone`), which moves with your vehicle. Enter your fixed Home Base coordinates in Options (check `home_base_source: configured` in attributes) to measure distance from a permanent home location.

### Why do integer count sensors (Clients, Satellites) show decimals in 5-minute graphs?

Home Assistant's Long-Term Statistics (`SensorStateClass.MEASUREMENT`) store 5-minute and hourly averages (`mean`, `min`, `max`). While individual readings and short-term History graphs are exact integers, the 5-minute mean of an integer count can naturally be a decimal (for example, `3.4` clients).

### Why doesn't a public Wi-Fi Captive Portal login page open behind a dual-router (Main Router + Wi-Fi Catcher) setup?

Public hotspot login pages (campgrounds, cafes, hotels) rely on intercepting local HTTP/DNS requests on the Wi-Fi link. Default RutOS DNS security filters (`Rebind protection`, `Filter private`), Flow Offloading, or an active Cellular Failover link can silently block the login page.

See the complete step-by-step [Wi-Fi Catcher & Captive Portal Setup](./rutos-wifi-captive-portal-guide.md) guide for the exact RutOS WebUI settings on both routers and the recommended sign-in workflow.
