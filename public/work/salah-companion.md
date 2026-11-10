# Salah Companion: offline utility with privacy built in.

> A technical case study of Salah Companion: offline prayer times, Qibla compass, Tasbih counter and Android widgets built with Flutter, with publicly inspectable source.

URL: https://rymthos.dev/work/salah-companion
Type: case-study

Salah Companion is a Flutter application for prayer times, Qibla direction, Tasbih counting and daily reflections. Its public repository makes the implementation available for inspection, including the offline and privacy decisions behind the product.

## Features visible in the product
- Astronomical prayer-time calculations with method and madhab settings
- Qibla compass using device sensors and geomagnetic correction
- Interactive Tasbih counter with targets and haptic feedback
- Duas and daily reflections from Quranic verses and hadith
- Android home-screen widgets in 2×2 and 4×2 sizes

## Why offline-first matters here
A prayer utility should remain useful with a weak connection and should not require identity to calculate a time or direction. Local calculation and storage avoid a remote account requirement and reduce the amount of personal information the app needs to handle.

## Engineering lessons for client apps
Small utilities still contain difficult edge cases: location permissions, sensor availability, calculation methods, time zones and background widget updates. Treating those cases as product requirements rather than afterthoughts is what makes the app dependable.
For a client MVP, the same approach means deciding early which data must work offline, which device features are optional and how the app behaves when permission is denied.

## Source and licence
The repository uses the PolyForm Noncommercial License 1.0.0. It permits inspection and specified non-commercial uses; it is source-available rather than an unrestricted commercial licence. Commercial use requires permission from the copyright holder.

## Frequently asked questions

### Is Salah Companion open source?

The source is publicly inspectable under the PolyForm Noncommercial License. That licence restricts commercial exploitation, so “source-available” is the more precise description.

### Does the app need an account?

No account is required for its core offline utility, according to the public project description.

### Can I review the code before hiring you?

Yes. The public repository is linked from this page specifically so technical buyers can inspect real work.

## Public references
- [Inspect the source](https://github.com/enoch77-max/Salah_Companion)
- [View on Google Play](https://play.google.com/store/apps/details?id=com.rymthos.salahcompanion)

## Related resources
- [Flutter app development](https://rymthos.dev/services/flutter-app-development)
- [Flutter app cost guide](https://rymthos.dev/guides/flutter-app-cost)
- [100ToolCrate case study](https://rymthos.dev/work/100toolcrate)

Contact: contact@rymthos.dev · WhatsApp: +880 1400 788 738