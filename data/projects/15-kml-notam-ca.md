---
title: KML for NOTAM.CA
development_start: "2022-06-10"
in_active_development: yes
technology_base: Rust
technologies:
  - hyper
  - reqwest
  - serde
  - kml
  - Docker
---

A small web tool that converts Canadian NOTAMs (Notices to Airmen) into a KML
network link feed for flight planning in Google Earth Pro. Built as a companion
project to [notam.ca](https://notam.ca), it is used daily by an aviation service.
