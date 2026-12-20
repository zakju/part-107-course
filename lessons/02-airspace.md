# Airspace

ACS Area II, tasks UA.II.A–B. Read this before the cards in [anki/02-airspace/](../anki/02-airspace/).

**After this lesson you can:** name each airspace class and its shape, tell from a sectional chart whether a spot needs ATC authorization, read altitude labels and obstruction numbers, decode an airport data block, and recognize special use airspace, TFRs and other hazards.

Facts marked † still need a page check ([why](README.md#sources-and-accuracy)).

Chart reading is a skill. Since **26 October 2026** the test can show current sectional excerpts that aren't in the printed supplement, so practise on many real charts, not only the supplement figures.

Primary sources: [AIM Ch. 3](https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap3_section_2.html) · [PHAK Ch. 15](https://www.faa.gov/sites/faa.gov/files/17_phak_ch15.pdf) · [Remote Pilot Study Guide](https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf) ch. 2 · [Chart Users' Guide](https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/) (CUG, effective 9 July 2026) · [§107.41](https://www.ecfr.gov/current/title-14/section-107.41)

## 1. The classes at a glance (UA.II.A)

![Side view of Class A, B, C, D, E and G, with B, C, D and E surface areas shaded as needing authorization](images/airspace-profile.svg)

| Class | Shape | Chart line | Drone needs ATC authorization? |
|---|---|---|---|
| **A** | 18,000 ft MSL up to and including FL600 | Not charted | Not relevant |
| **B** | Surface to ~10,000 ft MSL around the busiest airports, in tailored layers like an upside-down wedding cake | **Solid blue** | Yes |
| **C** | Surface to 4,000 ft above the airport: **5 NM** core from the surface, **10 NM** shelf from 1,200 to 4,000 ft above the airport | **Solid magenta** | Yes |
| **D** | Surface to ~2,500 ft above a towered airport | **Dashed blue** | Yes |
| **E surface area** | Starts at the surface at some non-towered airports with instrument approaches | **Dashed magenta** | Yes |
| **E** (other) | From **1,200 ft AGL** unless shown otherwise. A **700 ft AGL** floor is a fuzzy magenta band; other floors next to Class G are a fuzzy blue band; floors above 700 ft that differ are marked with a number. Federal airways start at 1,200 ft AGL | Fuzzy bands; airways in blue | No |
| **G** | Uncontrolled, from the surface up to the Class E floor, at most **14,500 ft MSL** | Not drawn | No |

Sources: AIM 3-2-2 to 3-2-6; study guide pp. 5–6; CUG pp. 16–17.

**The one rule to remember:** B, C, D and **E surface areas** need prior ATC authorization ([§107.41](https://www.ecfr.gov/current/title-14/section-107.41)). Request it through **LAANC** or **[FAADroneZone](https://faadronezone.faa.gov)** (AC 107-2A ¶5.10). If ATC can't approve it, the only other route is a **waiver** of §107.41.

- **Part-time towers:** when a Class D tower closes, its airspace becomes Class E or Class G (AIM 3-2-5). A chart note marks Class C, D or E surface areas that aren't continuous; check the Chart Supplement for hours (CUG pp. 16–17).
- **ATC and the National Airspace System:** controllers separate aircraft in controlled airspace and talk to manned pilots by radio. A remote pilot reaches ATC through LAANC or FAADroneZone, not the radio. †
- **Class C extras:** manned aircraft need two-way radio contact, and there is an uncharted outer area of about 20 NM (AIM 3-2-4).

## 2. Reading the labels (UA.II.A, UA.V.B K6)

![Examples of Class B, C, D and E chart symbols, an obstruction label and an airport data block, each decoded](images/sectional-labels.svg)

Airspace labels (CUG p. 16):

- **Altitudes are MSL, in hundreds of feet.** `70` over `30` means 7,000 ft MSL down to 3,000 ft MSL. `SFC` = surface.
- **`+45` floor** (Class B): the airspace starts just above 4,500 ft, so 4,500 and below is outside it.
- **`T` ceiling** (Class C): up to, but not including, the floor of the Class B above it.
- **Minus sign** (Class D, `-25`): up to but not including 2,500 ft MSL.
- Class E with a ceiling below 18,000 ft MSL is labeled with the word "ceiling" (CUG p. 17).

Everything else on the chart:

| Item | How to read it | Source |
|---|---|---|
| Scale and edition | **1:500,000**. Always use the current edition; check the effective date | CUG p. 10; study guide p. 67 |
| Airport color | **Blue** = control tower; **magenta** = no tower | CUG p. 15 |
| Data block | Name, ID, **CT** tower frequency (★ = part-time), ATIS/ASOS, **elevation** (highest point of the landing area), lighting (`L`; `*L` = limits, see the Chart Supplement), **longest runway in hundreds of feet**, UNICOM, CTAF, **RP** = right traffic pattern (`*RP` = see the Chart Supplement) | CUG pp. 15–16 |
| Runway length | Rounded to the nearest 100 ft using 70 as the break: 8,070 ft → `81`, 8,069 ft → `80` | CUG p. 15 |
| Beacon | A star by the airport = rotating or flashing beacon, dusk to dawn | CUG p. 15 |
| Obstructions | Charted when over **200 ft AGL** (over 299 ft inside yellow city areas). Top number **MSL**, number **in parentheses AGL**. Separate symbol for **1,000 ft AGL and higher**; a group symbol shows only the tallest. **UC** = under construction or unverified. Wind farms are hatched areas, and blade tips are **not lit** | CUG pp. 11, 33 |
| MEF | **Maximum elevation figure**: the highest terrain **or** obstacle in each grid square (ticked lines every **30 minutes** of latitude and longitude), **rounded up** to the next 100 ft and shown without the last two digits. 13,461 ft → 13,500 ft, charted as large `13`, small `5` | CUG p. 12 |
| Terrain | Contours every **500 ft** (intermediate 250 ft); close spacing = steep. Colors run from green (low) to brown (high) | CUG pp. 10–11 |
| Weather cameras | Shown on lower-48 sectionals since **19 March 2026**; useful for checking local conditions | CUG pp. 8, 14 |
| Latitude and longitude | Latitude runs north–south, longitude east–west. The lower 48 lie between 25°–49° N and 67°–125° W | Study guide pp. 68–69 |
| Variation | The angle between true and magnetic north, shown by **isogonic lines** | Study guide p. 69; CUG p. 32 |
| Towers | Stay **2,000 ft** sideways from skeletal towers; guy wires can reach about **1,500 ft** out | Study guide pp. 69–70 |

**Worked example: MSL to AGL.** A Class C shelf is labeled `40` over `15` and the ground below is 600 ft MSL. The shelf starts at 1,500 ft MSL, which is 1,500 − 600 = **900 ft AGL**. A drone at 400 ft AGL is under the shelf, outside Class C, so Class C authorization isn't needed there (check what lies below, which is usually Class E or G).

**Method for "what airspace is this spot in?"**

1. Find the nearest boundary lines and their colors.
2. Read the label: floor and ceiling in MSL.
3. Subtract the ground elevation to get AGL.
4. Compare with the planned altitude (400 ft AGL or less).

## 3. Special use airspace (UA.II.A K2)

| Type | Label | What it means for a drone |
|---|---|---|
| **Prohibited** | P-40 | No flight |
| **Restricted** | R-4401 | Only with permission of the **using or controlling agency** (§107.45); hazards such as artillery can be invisible |
| **Warning** | W-… | Starts **3 NM** off the U.S. coast and extends outward |
| **MOA** | Name + "MOA" | Military training; hours and altitudes are on the **back of the chart** |
| **Alert** | A-… | Heavy training; use caution |
| **Controlled firing area** | Not charted | Firing stops when an aircraft approaches |

Sources: PHAK pp. 15-3 to 15-5; study guide pp. 7–9.

## 4. Other airspace (UA.II.A K3)

- **NOTAMs** announce temporary changes such as closed runways, airspace restrictions and unlit towers. The remote PIC must check them before each flight (study guide p. 13; AC 107-2A ¶5.10.3).
- **TFRs** are issued as FDC NOTAMs ("FLIGHT RESTRICTIONS"). Only **national-security TFRs** are drawn on the chart (broken blue line; long-term National Defense Airspace is cross-hatched). Every other TFR is in NOTAMs only, so check [tfr.faa.gov](https://tfr.faa.gov) before **every** flight (study guide pp. 10–11; CUG p. 18).
- **Military training routes:** IR = instrument, VR = visual. **Four digits** (IR1206) = no segment above **1,500 ft AGL**, so jets fly at drone heights. **Three digits or fewer** (IR206) = at least one segment above 1,500 ft AGL. A route can be **several miles** wide either side of the centerline (CUG pp. 18–19).
- **National security areas:** pilots are asked to avoid them voluntarily; flight can be temporarily prohibited.
- **TRSA:** solid black line around a Class D primary airport; participation is voluntary.
- Also charted or listed: ADIZ, the flight restricted zones around Washington D.C., wildlife and national park areas (manned aircraft are asked to stay at least **2,000 ft AGL** above them), parachute jump areas (in the Chart Supplement), published VFR routes and tethered balloons.

## 5. Hazards and lighting (UA.II.B K4–K10)

- **Wires** are hard to see; plan around them (SAFO 10015).
- Watch for lasers, rising heat from smokestacks and cooling towers, unmanned balloons, and unlit ground hazards at night.
- A beacon turned on in daylight in a surface area often means visibility under 3 miles or a ceiling under 1,000 ft, but don't rely on it alone.
- Tall towers and buildings are lit with **red lights or flashing high-intensity white lights** (PHAK, FAA-H-8083-25C, p. 14-19). Unlit wires and guy wires stay invisible at night. †
- At night, the drone's anti-collision light must be visible for 3 SM ([Regulations](01-regulations.md#4-night-and-civil-twilight-uaib)). A manned aircraft's position lights show which way it's heading: **red on the left wingtip, green on the right, white on the tail**. †

| Airport beacon (AIM 2-1-9) | Airport |
|---|---|
| White and green | Civil land airport |
| White and yellow | Water airport |
| Green, yellow and white | Heliport |
| White and green with two quick white flashes between greens | Military |

## Must-know summary

- Authorization needed: B (solid blue), C (solid magenta), D (dashed blue), E surface (dashed magenta). Not needed: G and other E.
- Chart labels are MSL in hundreds of feet; subtract ground elevation for AGL.
- Obstruction: top number MSL, parentheses AGL.
- Blue airport = tower. `72` = 7,200 ft runway. RP = right pattern.
- TFRs: check NOTAMs every time. Four-digit MTRs stay at or below 1,500 ft AGL.
- Restricted area: permission from the using or controlling agency. MOA details: back of the chart.

## Check yourself

Answer each one aloud before opening it.

<details><summary>A spot is inside a dashed magenta circle. Does the drone need authorization at 200 ft AGL?</summary>

**Yes.** Dashed magenta is a Class E surface area, which starts at the ground.

</details>

<details><summary>A tower is charted as 1,412 over (712). How tall is it, and what is the ground elevation?</summary>

The tower is **712 ft AGL** tall. The ground is 1,412 − 712 = **700 ft MSL**.

</details>

<details><summary>What does a `-35` in a dashed blue box mean?</summary>

Class D from the surface up to but **not including 3,500 ft MSL**.

</details>

<details><summary>Where are the hours of an MOA listed?</summary>

On the **back of the sectional chart**.

</details>

<details><summary>A route is labeled VR1257. Why does it matter to a drone pilot?</summary>

Four digits mean no part of the route is **above 1,500 ft AGL**, so fast military jets may pass low.

</details>

**Related cards:** [anki/02-airspace/cards.yaml](../anki/02-airspace/cards.yaml).
