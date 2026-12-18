---
title: "Five signs your multi-site network has outgrown \"set and forget\""
category: Guides
service: networking
read_time: 5
summary: A network that grew one site at a time rarely behaves like one network. These are the warning signs we see most often, and what fixing them looks like.
---

Most multi-site networks weren't designed. They grew. A new store, depot or farm comes online, someone puts in a firewall and a switch, and it works. Repeat that over ten years and you end up with dozens of sites, each slightly different, and a network that's hard to secure and harder to support.

Here are the signs we look for when we first review a multi-site network.

## 1. Nobody's sure what firmware the firewalls are running

Firewalls are the front door of every site, and attackers actively target vulnerabilities in them. If your FortiGates or Meraki appliances aren't on a regular firmware cycle, and nobody can say what version each site is on, you have a security problem waiting to happen.

**What good looks like:** a known, supported firmware version across the fleet, updated on a schedule, with critical security fixes applied quickly.

## 2. Every site is configured a little differently

Different policy names, different VLANs, a rule someone added in 2019 "temporarily". Every difference makes troubleshooting slower and changes riskier, because you can't be confident what a change will do at each site.

**What good looks like:** standardised site templates, so every location behaves the same way and a change is tested once and rolled out everywhere.

## 3. A single link failure takes a site offline

If a cable cut or carrier outage means a site can't trade, take payments or reach head office, the network is more fragile than it needs to be. With SD-WAN and a backup link, which may just be a 4G or 5G service, most sites can fail over automatically and keep operating.

**What good looks like:** critical sites with two independent paths, automatic failover, and alerts when a link drops so you know before staff call.

## 4. You find out about problems from your staff

If the first sign of a problem is a phone call from a frustrated store manager, monitoring isn't doing its job. Link drops, high utilisation, failing hardware and expiring certificates can all be detected before they cause an outage.

**What good looks like:** 24/7 monitoring of every firewall, switch and link, with someone acting on the alerts.

## 5. Guest, staff and operational devices share the same network

Point-of-sale terminals, cameras, building systems, staff laptops and guest Wi-Fi often end up on one flat network. That means one compromised device can reach everything else.

**What good looks like:** segmented networks, with each type of device in its own zone and firewall rules controlling what can talk to what.

## Getting from here to there

None of this requires ripping everything out. In most reviews we find a business can get most of the benefit by standardising what's already in place, bringing firmware up to date, adding monitoring and planning hardware refreshes site by site.

With more than 100 FortiGate and Meraki firewalls under our management, this is the work we do every day. If any of these signs sound familiar, [let's have a conversation](/contact/).
