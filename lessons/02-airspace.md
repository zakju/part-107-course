# Airspace

Read this before the cards in [02-airspace/](../02-airspace/). Detail and every primary-source link are in [research/02-airspace.md](../research/02-airspace.md).

**After this lesson you can:** name each airspace class and its shape, tell from a sectional chart whether a spot needs ATC authorization, read altitude labels and obstruction numbers, decode an airport data block, and recognize special use airspace and TFRs.

Chart reading is a skill, and since 26 October 2026 the test can show real chart excerpts that aren't in the printed supplement. Practise on current charts, not only the supplement figures.

## 1. The classes at a glance

![Side view of Class A, B, C, D, E and G, with B, C, D and E surface areas shaded as needing authorization](images/airspace-profile.svg)

| Class | Shape | Chart line | Drone needs ATC authorization? |
|---|---|---|---|
| **B** | Surface to ~10,000 ft MSL, layered like an upside-down wedding cake | **Solid blue** | Yes |
| **C** | Surface to 4,000 ft above the airport: **5 NM** core, **10 NM** shelf from 1,200 ft | **Solid magenta** | Yes |
| **D** | Surface to ~2,500 ft above a towered airport | **Dashed blue** | Yes |
| **E surface area** | Starts at the surface around some non-towered airports | **Dashed magenta** | Yes |
| **E** (other) | Starts at **700 ft AGL** (fuzzy magenta band) or **1,200 ft AGL** | Fuzzy bands | No |
| **G** | Uncontrolled, from the surface up to Class E | Not drawn | No |
| **A** | 18,000 ft MSL to FL600 | Not drawn | Not relevant |

**The one rule to remember:** B, C, D and **E surface areas** need prior ATC authorization (§107.41). Request it through **LAANC** or **FAADroneZone**. If ATC can't approve it, the only other route is a waiver.

## 2. Reading the labels

![Examples of Class B, C, D and E chart symbols, an obstruction label and an airport data block, each decoded](images/sectional-labels.svg)

- **Altitudes on airspace labels are MSL, in hundreds of feet.** `70` over `30` means 7,000 ft MSL down to 3,000 ft MSL.
- **`+45` floor** (Class B): the airspace starts just above 4,500 ft, so 4,500 and below is outside it.
- **`T` ceiling** (Class C): up to the bottom of the Class B above it.
- **Minus sign** (Class D, `-25`): up to but not including 2,500 ft MSL.
- **Obstructions:** the top number is **MSL**, the number in parentheses is **AGL**. Towers 1,000 ft AGL or higher get their own symbol. Stay **2,000 ft** sideways from towers, whose guy wires can reach about 1,500 ft out.
- **Airport colors:** **blue** = control tower, **magenta** = no tower. Runway length is in **hundreds of feet** (`72` = 7,200 ft). **RP** = right-hand traffic pattern.
- **MEF** (big number in each grid square) = highest terrain or obstacle in that square, rounded up, in thousands and hundreds of feet MSL.

**Worked example: MSL to AGL.** A Class C shelf is labeled `40` over `15` and the ground below is 600 ft MSL. The shelf starts at 1,500 ft MSL, which is 1,500 − 600 = **900 ft AGL**. A drone at 400 ft AGL is under the shelf, outside Class C, so Class C authorization isn't needed there (check what lies below, which is usually Class E or G).

**Method for "what airspace is this spot in?"**

1. Find the nearest boundary lines and their colors.
2. Read the label: floor and ceiling in MSL.
3. Subtract the ground elevation to get AGL.
4. Compare with the planned altitude (400 ft AGL or less).

## 3. Special use and other airspace

| Type | Label | What it means for a drone |
|---|---|---|
| **Prohibited** | P-40 | No flight |
| **Restricted** | R-4401 | Only with permission of the **using or controlling agency**; hazards such as artillery can be invisible |
| **Warning** | W-… | Starts **3 NM** off the coast |
| **MOA** | Name + "MOA" | Military training; hours and altitudes are on the **back of the chart** |
| **Alert** | A-… | Heavy training; use caution |
| **Controlled firing area** | Not charted | Firing stops when an aircraft approaches |

- **TFRs** are issued by NOTAM. Only national-security TFRs are drawn on the chart, so check [tfr.faa.gov](https://tfr.faa.gov) before **every** flight.
- **Military training routes:** IR = instrument, VR = visual. **Four digits** (IR1206) = entirely at or below **1,500 ft AGL**, so these jets fly at drone heights.
- **Wildlife and national park areas:** manned aircraft are asked to stay above **2,000 ft AGL**.

## 4. Airport beacons

| Beacon | Airport |
|---|---|
| White and green | Civil land airport |
| White and yellow | Water airport |
| Green, yellow and white | Heliport |
| White and green with two quick white flashes | Military |

## Must-know summary

- Authorization needed: B (solid blue), C (solid magenta), D (dashed blue), E surface (dashed magenta). Not needed: G and other E.
- Chart labels are MSL in hundreds of feet; subtract ground elevation for AGL.
- Obstruction: top number MSL, parentheses AGL.
- Blue airport = tower. `72` = 7,200 ft runway. RP = right pattern.
- TFRs: check NOTAMs every time. Four-digit MTRs fly at or below 1,500 ft AGL.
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

Four digits mean the whole route is **at or below 1,500 ft AGL**, where fast military jets may pass low.

</details>

**Related cards:** [02-airspace/cards.yaml](../02-airspace/cards.yaml).
**Sources:** [research/02-airspace.md](../research/02-airspace.md), sections 1–6, citing AIM Ch. 3, PHAK Ch. 15, the Chart Users' Guide (9 July 2026) and [§107.41](https://www.ecfr.gov/current/title-14/section-107.41).
