---
sidebar_position: 1
slug: /
---

# The ConnectedVan Ecosystem

Welcome to **ConnectedVan**. Our mission is simple: **bring the power of a local-first Smart Home into your Camper Van, RV, Expedition Rig, or Boat.**

## The Problem
Modern campervans rely on great off-the-shelf hardware: a diesel heater from Autoterm, an industrial router from Teltonika, solar electronics from Victron, and separate tank or battery monitors. The result is usually a wall full of proprietary controllers and half a dozen disconnected phone apps that refuse to talk to each other.

## The ConnectedVan Solution
ConnectedVan is an open-source **hardware and Home Assistant software ecosystem** built to unify every part of your mobile setup under a single, local **Home Assistant** instance with zero cloud lock-in.

### Ecosystem Pillars

1. **[Hardware Modules](/docs/category/hardware-modules):** Purpose-built, galvanically isolated **ESP32-C6 PCBs** and ESPHome bridges that physically connect vehicle appliances to Home Assistant, starting with the **[Autoterm Heater Module](/docs/hardware-modules/autoterm-heater)**, with additional custom boards in development.
2. **[Home Assistant Integrations](/docs/category/home-assistant-integrations):** Local-first custom integrations (HACS-ready) tailored for off-grid living and mobile networking, starting with **[Teltonika RutOS Manager](/docs/home-assistant-integrations/teltonika-rutos-manager)**, with more integrations planned.
3. **[Custom Home Assistant Cards & Dashboards](/docs/home-assistant-integrations/teltonika-rutos-manager/dashboard-cards):** Native-HA Lovelace card suites bundled directly inside our integrations (zero separate installation), starting with the **10-card Teltonika RutOS dashboard suite** with a live interactive demo.

### The Roadmap
* [x] **Hardware Modules:** Custom ESP32-C6 board architecture & Autoterm Heater hardware/protocol documentation.
* [x] **Home Assistant Integrations:** Local-first custom integrations starting with Teltonika RutOS Manager.
* [x] **Bundled HA Dashboard Cards (Teltonika Suite):** 10 auto-registered native Lovelace cards included directly in Teltonika RutOS Manager v1.1.0.
* [ ] **Additional Custom Boards, Integrations & Cards:** Expanding hardware bridges, integrations, and dashboard cards for more vehicle systems.

Whether you are building a weekend camper or a full-time expedition vehicle, ConnectedVan puts you in complete, local control of your hardware and data.
