# 02 — Airspace classification and operating requirements (ACS Area II)

Covers ACS tasks UA.II.A–B. Chart reading is a skill. Since **October 26, 2026** the test can show current sectional excerpts that aren't in the printed supplement, so practise on many real charts, not just the supplement figures.

Primary sources: [AIM Ch. 3](https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap3_section_2.html) · [PHAK Ch. 15](https://www.faa.gov/sites/faa.gov/files/17_phak_ch15.pdf) · [Remote Pilot Study Guide](https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf) ch. 2 · [Chart Users' Guide](https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/) · [§107.41](https://www.ecfr.gov/current/title-14/section-107.41)

---

## 1. Airspace classes — UA.II.A

| Class | Typical shape | Sectional depiction | Part 107 |
|---|---|---|---|
| **A** | 18,000 ft MSL up to and including FL600 | Not charted | Not relevant to sUAS |
| **B** | Surface to ~10,000 ft MSL around the busiest airports; upside-down wedding cake of tailored layers | **Solid blue** lines | ATC authorization |
| **C** | Surface to 4,000 ft above airport elevation. **5 NM** core from the surface; **10 NM** shelf from 1,200 to 4,000 ft above the airport | **Solid magenta** lines | ATC authorization |
| **D** | Surface to ~2,500 ft above airport elevation, around towered airports | **Dashed blue** line; a minus sign before the ceiling means "up to but not including" | ATC authorization |
| **E surface area** | Starts at the surface at some non-towered airports with instrument approaches | **Dashed magenta** line | ATC authorization |
| **E (other)** | Floor at **700 ft AGL** (magenta vignette), **1,200 ft AGL** (blue vignette), or **14,500 ft MSL** where nothing else is charted. Federal airways start at 1,200 ft AGL | Vignettes; airways in blue | No authorization needed |
| **G** | Uncontrolled. Surface up to the floor of the overlying Class E | Not outlined, it's what's left | No authorization needed |

Sources: AIM 3-2-2 to 3-2-6; study guide pp. 5–6; Chart Users' Guide (2019 ed.) p. 17.

**Labels:** Class B and C ceiling/floor numbers are in **hundreds of feet MSL**, ceiling over floor, e.g. `70 / 30` = 7,000 ft MSL down to 3,000 ft MSL. `SFC` = surface.

**Part-time towers:** when a Class D tower closes, the airspace reverts to Class E or Class G (AIM 3-2-5). Check the Chart Supplement.

**Class C extras (useful for context questions):** two-way radio contact required for manned aircraft; an uncharted procedural outer area of about 20 NM (AIM 3-2-4).

> To verify against the current Chart Users' Guide: symbol details here come from the 2019 edition, because the full current PDF (effective 9 July 2026) couldn't be fetched during research.

---

## 2. Special use airspace — UA.II.A K2

| Type | Label | What it means for you |
|---|---|---|
| **Prohibited** | P- + number (e.g. P-40) | Flight prohibited |
| **Restricted** | R- + number (e.g. R-4401) | Need permission from the using/controlling agency (§107.45). Hazards like artillery may be invisible |
| **Warning** | W- + number | From **3 NM** off the U.S. coast outward |
| **MOA** | Name (e.g. Camden Ridge MOA) | Military training. Times and altitudes are on the **back of the sectional** |
| **Alert** | A- + number | High training volume. Use caution |
| **Controlled firing area** | Not charted | Activity stops when aircraft approach |

Sources: PHAK pp. 15-3 to 15-5; study guide pp. 7–9.

---

## 3. Other airspace — UA.II.A K3

- **TFRs:** issued as FDC NOTAMs ("FLIGHT RESTRICTIONS"). Check [tfr.faa.gov](https://tfr.faa.gov) during planning (study guide pp. 10–11).
- **Military training routes:** IR = instrument, VR = visual.
  - **4 digits** (IR1206): no segment above **1,500 ft AGL**. This is the one that matters at drone altitudes.
  - **3 digits** (IR206): one or more segments above 1,500 ft AGL.
- **National security areas:** pilots are asked to voluntarily avoid them; flight can be temporarily prohibited.
- **TRSA:** solid black line; the primary airport is Class D (blue segmented line). Participation is voluntary.
- Also listed: ADIZ, FRZs around Washington D.C., wildlife and national park areas (manned aircraft are asked to stay at least **2,000 ft AGL** above them), parachute jump areas (listed in the Chart Supplement), published VFR routes, tethered balloons.

---

## 4. Getting into controlled airspace — UA.II.B K2

- Class B, C, D and Class E surface areas need **prior ATC authorization** (§107.41).
- Request through the FAA process: LAANC or [FAADroneZone](https://faadronezone.faa.gov) (AC 107-2A ¶5.10).
- If ATC can't approve, the remote pilot can apply for a **waiver** of §107.41.

---

## 5. Reading a sectional — UA.II.A / UA.V.B K6

| Item | How to read it | Source |
|---|---|---|
| Scale / update | **1:500,000**, revised regularly. Always use the current edition | Study guide p. 67 |
| Airport colors | **Blue** = towered; **magenta** = non-towered | CUG p. 16 |
| Data block | Name, ID, **CT** (tower frequency; a star means part-time), ATIS, **elevation**, lighting, **longest runway in hundreds of feet**, UNICOM, CTAF, **RP** = right traffic pattern | CUG p. 16 |
| Obstructions | Top number = **MSL** elevation; number **in parentheses = AGL** height. Different symbol at 1,000 ft AGL and higher. **UC** = under construction or unverified | CUG pp. 12, 33 |
| MEF | **Maximum elevation figure**: the highest elevation in each quadrant bounded by ticked lines every **30 minutes** of latitude and longitude | CUG p. 12 |
| Lat/long | Latitude N–S, longitude E–W. The lower 48 lie between 25°–49° N and 67°–125° W | Study guide pp. 68–69 |
| Variation | Angle between true and magnetic north, shown by **isogonic lines** | Study guide p. 69 |
| Towers | Stay **2,000 ft** horizontally from skeletal structures; guy wires can extend ~**1,500 ft** | Study guide pp. 69–70 |

---

## 6. Hazards and lighting — UA.II.B K4–K10

- **Wire environment** (SAFO 10015): wires are hard to see; plan around them.
- Watch for lasers, thermal plumes (smokestacks, cooling towers), unmanned balloons, and unlit ground hazards at night.
- **Airport beacons** (AIM 2-1-9):
  - civil land = **white + green**
  - water = white + yellow
  - heliport = green + yellow + white
  - military = white + green with **two quick white flashes** between greens
- A beacon on in daylight in a surface area often means visibility under 3 miles or ceiling under 1,000 ft, but don't rely on it alone.
- Night operations: your anti-collision light must be visible for 3 SM (§107.29). Manned-aircraft position lights tell you which way they're heading.
