---
title: HA Tunnel
development_start: "2025-12-08"
in_active_development: yes
technology_base: Rust
technologies:
  - Tokio
  - Axum
  - Reqwest
  - tungstenite
  - Claude Code
links:
  github: https://github.com/fkrauthan/ha-tunnel
---

HA Tunnel (Home Assistant Tunnel) is a secure WebSocket tunnel that exposes Home Assistant to Amazon Alexa and Google Assistant without
requiring port forwarding or a public IP address. Written entirely in Rust and compatible as a Home Assistant add-on, it runs fast with
minimal resources.
