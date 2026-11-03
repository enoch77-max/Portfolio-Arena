---
title: Building an Offline-First Flutter App with Zero Tracking: Lessons from Salah Companion
published: false
description: How we engineered Salah Companion—an open-source Flutter mobile app with offline astronomical calculation math, zero analytics tracking, and sub-100ms startup times.
tags: flutter, dart, opensource, privacy, mobile
canonical_url: https://rymthos.dev
---

# Building an Offline-First Flutter App with Zero Tracking: Lessons from Salah Companion

Most modern mobile apps have become tracking beacons. The moment you launch an app, dozens of third-party SDKs phone home: Firebase Analytics, adjust, Facebook Graph, Crashlytics, and behavioral telemetry daemons eating up battery and cellular data.

When we set out to build [Salah Companion](https://github.com/enoch77-max/Salah_Companion)—an open-source Islamic prayer and Qibla utility—we set a non-negotiable architectural invariant:

> **Zero network requests. Zero telemetry. Zero ads. 100% offline mathematical certainty.**

Here is the engineering architecture behind how we built it with Flutter and Dart, and how you can apply these principles to your own client applications.

---

## 1. Replacing Cloud APIs with Deterministic Math

Most prayer apps query a remote REST API on every launch to fetch prayer times for the user's city. If the server is slow, the user is stranded. If the server goes down, the app fails.

Instead of relying on remote servers, we embedded pure astronomical calculation algorithms directly into Dart.

### How It Works:

- The app takes the user's geographic coordinates (latitude and longitude) and the date.
- It computes the sun's declination and the equation of time using spherical trigonometry.
- It calculates astronomical angles (Fajr dawn angles, solar noon transit, and sunset refraction) locally on the device's CPU.
- **Execution Time**: Less than **2 milliseconds** on a standard smartphone CPU.

Because no server exists, the app never fails. It works in the middle of the Sahara Desert or 35,000 feet in the air on airplane mode without dropping a single calculation.

---

## 2. Low-Overhead State Management with Riverpod

In Flutter, keeping widget rebuild trees minimal is crucial for achieving consistent 60fps animations, especially on older Android hardware.

We used **Riverpod** for declarative, compile-time safe state management:

- **Separation of Concerns**: UI widgets never calculate coordinates or handle compass sensor streams directly.
- **Auto-Disposal of Sensors**: The magnetometer and gyroscope sensor streams for the Qibla compass automatically cancel when the user leaves the compass screen, preventing background sensor battery drains.
- **Immutable State Projections**: Calculation models are immutable value classes, making unit testing straightforward without needing complex mocking libraries.

---

## 3. The Power of Radical Privacy as a Feature

Users today are experiencing intense privacy fatigue. When you build software that explicitly respects their autonomy—asking only for coarse device location and never storing or transmitting personal data—word of mouth spreads organically.

At [Rymthos Dev](https://rymthos.dev), we treat privacy and zero-bloat architecture as core product design pillars:

- Strip out unused external packages.
- Never add an analytics SDK unless there is an overwhelming business justification.
- Deliver full source code transparency to clients.

You can inspect the entire open-source repository on GitHub at [github.com/enoch77-max/Salah_Companion](https://github.com/enoch77-max/Salah_Companion).

---

## Key Takeaways for Mobile Engineers

1. **Move logic closer to the user**: If a calculation can be computed in pure math on the phone, don't build a cloud API endpoint for it.
2. **Design for the offline case first**: An offline-first app is inherently fast because local reads take microseconds compared to 300ms round-trip network hops.
3. **Respect battery life**: Listen to hardware sensors (GPS, compass, accelerometer) only when the screen is actively visible.

Are you building offline-first apps in Flutter or Kotlin? Check out our studio at [Rymthos Dev](https://rymthos.dev) or explore our [mobile engineering catalog](https://rymthos.dev/#/services). Let me know your thoughts in the comments!
