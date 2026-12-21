---
title: "UL94 V-0 Plastic for Electrical Parts: How to Choose a Grade"
date: "2026-12-21"
category: "Material Selection"
author: "harish-kumar"
excerpt: "UL94 V-0 is the flame rating most electrical drawings ask for, but it only holds at the thickness and colour the resin was tested in. Here is what HB, V-2, V-1, V-0 and 5VA mean, how glow-wire rules differ, and how to pick an FR grade for enclosures, connectors and terminal parts."
metaDescription: "UL94 V-0 plastic for electrical parts: HB, V-2, V-1, V-0 and 5VA explained, why thickness and colour matter, glow-wire rules, and FR PC, ABS, PA66 options."
keywords: ["UL94 V-0 plastic", "UL94 ratings explained", "flame retardant plastic for electrical parts", "FR ABS", "flame retardant polycarbonate", "glow wire test"]
faqs:
  - q: "What is the difference between UL94 V-0, V-1 and V-2?"
    a: "All three are vertical burn tests with two 10-second flame applications. V-0 requires each afterflame to stop within 10 seconds, a total of 50 seconds or less over the set, and no flaming drips. V-1 allows 30 seconds per application and 250 seconds in total, still with no flaming drips. V-2 has the same times as V-1 but allows drips that ignite the cotton below."
  - q: "Does a V-0 resin make my moulded part V-0?"
    a: "Only if the part's walls are at least as thick as the minimum thickness the resin was rated at, and the colour is one covered by the rating. A grade can be V-0 at 3 mm and only V-2 at 1 mm, so check the thinnest wall of your part against the datasheet or UL Yellow Card."
  - q: "Is UL94 V-0 enough for a household appliance?"
    a: "Not always. Appliance standards based on IEC 60335-1 also use glow-wire tests. For parts in unattended appliances that support connections carrying more than 0.2 A, a common route is a material with a glow-wire flammability index of at least 850 °C and a glow-wire ignition temperature of at least 775 °C, or a glow-wire test on the finished part. Check the exact clause with your certification lab."
  - q: "Which plastics are used for flame-retardant electrical parts?"
    a: "Common choices are FR ABS and FR PC/ABS for enclosures, FR polycarbonate where impact strength or transparency matters, and glass-filled FR nylon (PA66) or polyester (PBT, PET) for connectors and terminal blocks that need heat and tracking resistance."
---

**Short answer:** a **UL94 V-0** plastic is one that, in a vertical flame test, stops burning within 10 seconds of each flame application and does not drip flaming particles. For electrical parts, pick an FR grade whose V-0 rating is listed at a thickness **equal to or thinner than your part's thinnest wall**, in the colour you will mould, and check whether your product standard also asks for glow-wire, tracking (CTI) or temperature-index (RTI) values. The rating belongs to the resin grade, not to "ABS" or "nylon" in general.

"Material: V-0" is one of the most common notes we see on drawings for switch parts, connector bodies and small enclosures. It is also one of the most often misunderstood. The same resin can be V-0 at one thickness and V-2 at another, and a perfectly good V-0 part can still fail an appliance glow-wire requirement. This article explains the ratings and gives a practical way to choose.

## What the UL94 ratings mean

UL94 tests small moulded bars with a laboratory burner. The ratings below are from UL Solutions' description of the test.

| Rating | Test | Pass criteria (summary) |
| --- | --- | --- |
| HB | Horizontal bar, 30 s flame | Burning rate ≤ 40 mm/min (3–13 mm thick) or ≤ 75 mm/min (under 3 mm), or flame stops before the first mark |
| V-2 | Vertical bar, 20 mm flame, 2 × 10 s | Each afterflame ≤ 30 s; total ≤ 250 s; flaming drips **allowed** |
| V-1 | As V-2 | Each afterflame ≤ 30 s; total ≤ 250 s; afterflame + afterglow ≤ 60 s; **no** flaming drips |
| V-0 | As V-2 | Each afterflame ≤ 10 s; total ≤ 50 s; afterflame + afterglow ≤ 30 s; **no** flaming drips |
| 5VB | Vertical bar and plaque, 125 mm flame, 5 applications | Afterflame + afterglow ≤ 60 s; no drips; holes in the plaque allowed |
| 5VA | As 5VB | As 5VB, but **no holes** in the plaque |

In the V tests, the "total" is the sum over all flame applications on the specimen set, and no specimen may burn up to the holding clamp. Specimens are conditioned for 2 days at 23 °C and 50% RH, or 7 days at 70 °C, before testing. UL describes the 5V flame as about five times more severe than the V flame, so a 5VA or 5VB rating is a step above V-0. Note that the same resin can carry different ratings at different thicknesses — BASF's Ultramid A3X2G5, for instance, is listed as only HB at 0.4 mm but V-0 from 0.81 mm.

## Why thickness and colour decide the rating

UL94 ratings are always listed against a minimum thickness. Thinner walls burn more easily, so a rating earned on a 3 mm bar says nothing about a 1 mm wall. Real datasheets show how big the difference can be:

| Grade (FR system) | Type | UL94 ratings listed |
| --- | --- | --- |
| Covestro Makrolon 6555 | FR polycarbonate | V-2 at 1.0 mm; V-0 at 3.0 mm |
| SABIC Cycoloy C6600 | FR PC/ABS, non-brominated | V-2 at 0.75 mm; V-0 at 1.5 mm; 5VB at 2.0 mm |
| SABIC Cycoloy C2950 | FR PC/ABS, non-brominated | V-0 at 1.5 mm; 5VB at 2.5 mm |
| SABIC Cycolac FR15 | FR ABS | V-0 at 1.5 mm; 5VA at 2.49 mm |
| BASF Ultramid A3X2G5 | PA66-GF25, red phosphorus FR | V-0 at 0.81, 1.5 and 3.0 mm; 5VA at 3.0 mm |
| Rynite FR945 | PET, 45% glass/mineral, FR | V-0 at 0.8 and 1.5 mm; 5VA at 1.5 mm |

*From the datasheets listed under Sources. Check the current datasheet and UL Yellow Card for the exact grade, colour and thickness you will use.*

So if your connector body has 0.8 mm walls, the Makrolon grade above is not a V-0 choice for it, while the glass-filled PA66 and PET grades are. If your enclosure is 2 mm thick, all the PC/ABS and ABS grades listed reach V-0.

Colour matters too. BASF's Ultramid A3X2G5 datasheet lists its UL ratings separately for natural, black and grey, notes that not every rating applies to every colour, and allows up to 50% regrind with the same flammability rating for black only. If you need a special colour or plan to use regrind, confirm it is covered before you approve samples.

## UL94 is not the only fire test

UL94 is a materials screening test. Product standards often add other requirements.

**Glow wire (IEC 60695-2 series).** Instead of a flame, a heated wire loop is pressed against the material — commonly at 850 °C for 30 seconds — to simulate an overheating connection. Two material values are reported:

- **GWFI** (glow-wire flammability index, IEC 60695-2-12): the highest temperature at which the material does not ignite, or self-extinguishes within 30 seconds after the wire is removed.
- **GWIT** (glow-wire ignition temperature, IEC 60695-2-13): based on the lowest temperature at which the material ignites and burns for more than 5 seconds.

For household appliances built to IEC 60335-1, parts in unattended appliances that support connections carrying more than 0.2 A are the most demanding case. According to TE Connectivity's summary, the material route is a GWFI of at least 850 °C plus either a GWIT of at least 775 °C, or a glow-wire test on the finished product (750 °C, with any flame out within 2 seconds), or further checks on nearby parts. A V-0 rating alone does not satisfy this. Makrolon 6555, for example, lists GWFI 960 °C and GWIT 875 °C at 1.5 mm; Rynite FR945 lists GWIT 825 °C at 0.75 and 1.5 mm.

**Tracking resistance (CTI).** For terminal blocks and parts between live contacts, the comparative tracking index matters. The BASF datasheet lists CTI 550 for Ultramid A3X2G5, while Makrolon 6555 lists 225 — one reason glass-filled nylon and polyester are preferred for terminal parts and PC for covers.

**Long-term heat (RTI).** The relative thermal index from UL 746B tells you the temperature a material can be used at long-term. Listed RTIs differ widely: 60 °C for Cycolac FR15, 80 °C (electrical) for Cycoloy C6600, 125 °C for Makrolon 6555 and 120 °C (electrical) for Ultramid A3X2G5. Parts near heat sources, coils or resistors need the higher end.

## Where to find the proof: the UL Yellow Card

When a plastic is UL Recognized, UL issues a Yellow Card that lists its safety-related properties, and the certified grade appears in the UL Product iQ and Prospector databases. Ask your moulder to quote the exact grade and colour code and to share its Yellow Card or file number. Your product certifier will check the part against that listing, so a "similar" or unlisted resin can cost you a re-test.

## Typical choices for electrical parts

| Part | Common FR material | Why |
| --- | --- | --- |
| Small enclosures, covers, adaptor housings | FR ABS, FR PC/ABS | Easy to mould, good finish, V-0 around 1.5 mm |
| Covers needing high impact, heat or transparency | FR PC | Tough, high RTI, high glow-wire values; check thin-wall rating |
| Connector bodies, terminal blocks, switch bases | Glass-filled FR PA66, PBT or PET | V-0 in thin walls, high CTI, high heat deflection |
| Insert-moulded terminals | Glass-filled FR PA66 or polyester | Stiff and heat resistant (Ultramid A3X2G5 lists 240 °C HDT at 1.8 MPa) |

Moulding notes: processing windows differ a lot between FR grades, so never run an FR grade on the settings of its general-purpose cousin. Cycolac FR15 lists a melt range of only about 199–221 °C, well below general-purpose ABS, while Makrolon 6555 runs at 280–320 °C after drying at 120 °C. Follow the processing sheet for the exact grade.

## Checklist before you write "V-0" on a drawing

1. **Name the standard your product will be certified to** (for appliances, usually one based on IEC 60335-1) and ask which flammability, glow-wire and CTI values it needs for this part.
2. **Measure the thinnest wall** in the flame-relevant area, not the nominal wall.
3. **Choose a grade rated V-0 at or below that thickness**, in your colour.
4. **Check GWFI/GWIT, CTI and RTI** if the part carries or supports live connections or sits near heat.
5. **Decide on halogen-free** if your customer or market requires it — the Cycoloy grades above are non-brominated, and Celanese offers non-halogen FR PBT grades.
6. **Write the grade on the drawing** (or "UL94 V-0 at x mm, UL Recognized, approved equivalent"), and keep the Yellow Card with the PPAP or first-article file.

## How AD Polymers can help

AD Polymers moulds small precision parts from 0.5 to 250 g at our plant in Parwanoo, Himachal Pradesh, including [electrical and electronic components](/industries/electronics-enclosures) in flame-retardant grades of [polycarbonate](/materials/polycarbonate-pc), [ABS](/materials/abs-injection-moulding) and [glass-filled nylon](/materials/nylon-pa6). The UL rating comes from the resin maker for the grade you specify; we mould to that grade, design the tool in-house around its shrinkage, and can add brass terminals by [insert moulding](/services/insert-moulding). Parts can ship in cartons from our own corrugated box unit. Get a first estimate from the [Instant Quote tool](/tools/instant-quote) or [send us your drawing](/contact) and we will suggest suitable grades.

## Sources

- [Flammability – UL 94 V](https://www.ul.com/en/solutions/test-methods/combustion-fire/flammability/flammability-ul-94-v.html) — UL Solutions
- [Flammability UL94](https://specialchem.com/plastics/guide/flammability-ul94) — SpecialChem
- [How to read the UL Yellow Card](https://www.ul.com/resources/how-read-ul-yellow-card) — UL Solutions
- [Understanding the UL 746 series standards](https://www.ul.com/services/understanding-ul-746-series-standards) — UL Solutions
- [Glow wire testing for the appliance industry](https://te.com/content/dam/te-com/documents/appliances/global/glow-wire-testing-for-appliance-industry.pdf) — TE Connectivity
- [UL 94 flammability testing versus the IEC 60695-2 glow wire testing](https://blog.interpower.com/infopower/ul-94-flammability-testing-versus-the-iec-60695-2-glow-wire-testing) — Interpower
- [Makrolon 6555 datasheet](https://www.protolabs.com/media/f44bjb4r/makrolon-6555.pdf) — Covestro (via Protolabs)
- [Cycoloy C6600 datasheet](https://protolabs.com/media/045kkutf/cycoloy-c6600.pdf) — SABIC (via Protolabs)
- [Cycoloy C2950 datasheet](https://Protolabs.com/media/54vdxiam/cycoloy-c2950.pdf) — SABIC (via Protolabs)
- [Cycolac FR15 datasheet](https://sushengpolymer.com/media/pdf/EbGCS3_CYCOLAC-FR15-resin.pdf) — SABIC (via distributor)
- [Ultramid A3X2G5 datasheet](https://download.basf.com/p1/8a8082587fd4b608017fd647ce083a48/en/ULTRAMID%25C2%25AE_A3X2G5) — BASF
- [Rynite FR945 BK507 datasheet](https://protolabs.com/media/bukfmmoe/rynite-fr945-bk507.pdf) — via Protolabs
- [Celanex PBT flame retardant product guide](https://entecpolymers.com/resources/product-guides/celanese-celanex-pbt-flame-retardant-product-guide) — Entec Polymers
