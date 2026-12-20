# Regulations

ACS Area I, tasks UA.I.A–F. Read this before the cards in [anki/01-regulations/](../anki/01-regulations/).

**After this lesson you can:** state the operating limits from memory, say who is responsible for a flight and what must be reported, tell when night and twilight rules apply, list what can and can't be waived, pick the right over-people category, and explain the three ways to meet Remote ID.

**14 CFR is the authority.** Where the study guide or an advisory circular disagrees with the current CFR, the CFR wins.

Facts marked † still need a page check ([why](README.md#sources-and-accuracy)).

Primary sources: [14 CFR Part 107](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107) · [14 CFR Part 89](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-89) · [AC 107-2A](https://www.faa.gov/regulations_policies/advisory_circulars/index.cfm/go/document.information/documentNumber/107-2A) · [UAS ACS](https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf)

## 1. What Part 107 covers (UA.I.A)

| Term | Meaning |
|---|---|
| Small unmanned aircraft | **Under 55 lb** at takeoff, counting everything on board or attached |
| Small UAS | The aircraft plus its control station, communication links and anything else needed to fly it safely |
| Control station | The interface the remote pilot uses to control the flight path |
| Visual observer (VO) | A person the remote PIC designates to help see and avoid traffic and hazards |
| Corrective lenses | Glasses or contacts only |

Source: [§107.3](https://www.ecfr.gov/current/title-14/section-107.3).

Part 107 does **not** cover air carrier operations, recreational flying under 49 U.S.C. 44809, operations under a §44807 exemption (when the holder chooses it), or Part 91 operations with an airworthiness-certificated UAS ([§107.1](https://www.ecfr.gov/current/title-14/section-107.1)).

- **Registration:** register the aircraft under Part 47 or 48, online through [FAADroneZone](https://faadronezone.faa.gov), before flying under Part 107 ([§107.13](https://www.ecfr.gov/current/title-14/section-107.13); AC 107-2A ¶5.4).
- **Falsification:** a fraudulent or intentionally false entry on an application, certificate or required record is grounds for denial, suspension or revocation ([§107.5](https://www.ecfr.gov/current/title-14/section-107.5)).
- **Inspection:** carry the remote pilot certificate **and** an ID, physically and within reach. Show them on request to the FAA, NTSB, TSA or any federal, state or local law enforcement officer. The FAA may inspect or test the aircraft, the crew and required records ([§107.7](https://www.ecfr.gov/current/title-14/section-107.7)).

## 2. The operating limits (UA.I.B)

![Side view: 400 ft AGL ceiling, higher allowed within 400 ft of a structure, 500 ft below and 2,000 ft from clouds, 87 kt, 3 SM](images/limits.svg)

| Limit | Value |
|---|---|
| Altitude | **400 ft AGL**. Near a structure: within a **400 ft radius** of it and no more than **400 ft above its top** |
| Speed | **87 kt** (100 mph) groundspeed |
| Visibility | **3 SM**, measured from the control station |
| Clouds | **500 ft below**, **2,000 ft horizontally** |

Source: [§107.51](https://www.ecfr.gov/current/title-14/section-107.51).

**Worked example:** a 600 ft tower lets the drone climb to 1,000 ft AGL, but only within 400 ft of the tower.

## 3. Who is responsible (UA.I.B)

- The **remote pilot in command (PIC)** is designated before or during the flight and is the final authority ([§107.19](https://www.ecfr.gov/current/title-14/section-107.19)). A person without a certificate may fly only under the **direct supervision** of a remote PIC who can **take control immediately** ([§107.12](https://www.ecfr.gov/current/title-14/section-107.12)).
- **Automated flight** (waypoints, autopilot) is allowed, but the remote PIC must always be able to take manual control. †
- **Emergency:** the PIC may break any Part 107 rule as needed, and reports in writing **only if the FAA asks** ([§107.21](https://www.ecfr.gov/current/title-14/section-107.21)).
- **Condition and fitness:** check the aircraft is safe **before each flight** and stop once it isn't ([§107.15](https://www.ecfr.gov/current/title-14/section-107.15)). No one may fly or act as PIC or VO with a known physical or mental condition that would interfere ([§107.17](https://www.ecfr.gov/current/title-14/section-107.17)).
- **Visual line of sight** means unaided eyes (glasses and contacts allowed); binoculars and FPV goggles don't count. The PIC and the person at the controls, **or** a VO, must see the aircraft well enough to know its location, attitude, altitude and direction and to watch for hazards. With a VO, the crew must be able to talk to each other at all times and coordinate their scanning ([§§107.31–33](https://www.ecfr.gov/current/title-14/section-107.31)).

### Prohibited or restricted actions

| Rule | Detail | Source |
|---|---|---|
| Careless or reckless | Not allowed. Dropping objects only if there's no undue hazard | [§107.23](https://www.ecfr.gov/current/title-14/section-107.23) |
| Moving vehicles | Never from a moving aircraft. From a moving car or boat only over a **sparsely populated** area, and never carrying property for hire | [§107.25](https://www.ecfr.gov/current/title-14/section-107.25) |
| Multiple aircraft | One person, one aircraft at a time (as pilot, at the controls or as VO) | [§107.35](https://www.ecfr.gov/current/title-14/section-107.35) |
| Hazardous materials | Can't be carried (49 CFR 171.8) | [§107.36](https://www.ecfr.gov/current/title-14/section-107.36) |
| Right of way | Yield to **every** aircraft; don't pass over, under or ahead unless well clear | [§107.37](https://www.ecfr.gov/current/title-14/section-107.37) |
| Transponder / ADS-B Out | Off unless the FAA authorizes it | [§§107.52–53](https://www.ecfr.gov/current/title-14/section-107.52) |

### Airspace, airports and notices

- **Class B, C, D and Class E surface areas** need **prior ATC authorization**; Class G and Class E above the surface don't ([§107.41](https://www.ecfr.gov/current/title-14/section-107.41); see [Airspace](02-airspace.md)).
- Don't interfere with airport operations or traffic patterns ([§107.43](https://www.ecfr.gov/current/title-14/section-107.43)).
- Prohibited and restricted areas need permission from the **using or controlling agency** ([§107.45](https://www.ecfr.gov/current/title-14/section-107.45)).
- Obey TFRs and NOTAM-designated areas (§§91.137–91.145, §99.7) ([§107.47](https://www.ecfr.gov/current/title-14/section-107.47)).

### Preflight ([§107.49](https://www.ecfr.gov/current/title-14/section-107.49))

Before flight the remote PIC must:

1. Assess the environment: weather, airspace and restrictions, people and property on the ground, ground hazards.
2. Brief everyone involved on conditions, emergency procedures, roles and hazards.
3. Check the control links work.
4. Check there's enough power for the planned flight.
5. Check any attached or carried object is secure and doesn't affect handling.
6. For flight over people, confirm the aircraft meets its category.

**Carrying property for hire** (AC 107-2A ¶5.15): total weight under **55 lb** including cargo, within **one state**, within visual line of sight, and not from a moving vehicle or aircraft.

## 4. Night and civil twilight (UA.I.B)

![Timeline: night, 30-minute civil twilight, day, 30-minute twilight, night, with the requirement for each](images/twilight.svg)

- **Civil twilight** (outside Alaska) is the 30 minutes before official sunrise and the 30 minutes after official sunset.
- Twilight and night both need an **anti-collision light visible for 3 SM**, with a flash rate that helps avoid a collision. The light may be dimmed for safety but not turned off.
- Night also needs the initial test or recurrent training taken **after 6 April 2021**.

Source: [§107.29](https://www.ecfr.gov/current/title-14/section-107.29).

## 5. Certificate, reporting and fitness (UA.I.C)

| Rule | Number to know | Source |
|---|---|---|
| Minimum age | **16**, and able to read, speak, write and understand English | [§107.61](https://www.ecfr.gov/current/title-14/section-107.61) |
| Knowledge | Pass the initial test, **or** hold a Part 61 certificate with a current flight review (§61.56) and the §107.74 training | §107.61 |
| Recurrent training | Within the previous **24 calendar months** | [§107.65](https://www.ecfr.gov/current/title-14/section-107.65) |
| Temporary certificate | Valid up to **120 calendar days** | [§107.64](https://www.ecfr.gov/current/title-14/section-107.64) |
| Retest after failing | Wait **14 calendar days** | [§107.71](https://www.ecfr.gov/current/title-14/section-107.71) |
| Cheating on the test | Barred **1 year**; certificates can be suspended or revoked | [§107.69](https://www.ecfr.gov/current/title-14/section-107.69) |
| Drug conviction, §91.17–19 violation or refusing an alcohol test | Denial for up to **1 year**, or suspension or revocation | [§§107.57–59](https://www.ecfr.gov/current/title-14/section-107.57) |
| Change of address | Certificate can't be used after **30 days** unless the FAA is told | [§107.77](https://www.ecfr.gov/current/title-14/section-107.77) |
| Accident report to the FAA | Within **10 calendar days** | [§107.9](https://www.ecfr.gov/current/title-14/section-107.9) |
| Alcohol | None within **8 hours**, blood alcohol under **0.04%**, not under the influence; no drugs that affect judgment | [§107.27](https://www.ecfr.gov/current/title-14/section-107.27); study guide p. 45 |

- **Applying:** through **IACRA, Form 8710-13**. TSA vets the applicant before a temporary certificate is issued (AC 107-2A ¶6.2–6.6).
- **What must be reported:** **serious injury** (AIS level 3 or higher, AC 107-2A ¶4.4), **any loss of consciousness**, or damage to property other than the drone unless the repair cost, or the fair market value for a total loss, is **$500 or less**. NTSB reporting is a separate requirement.

**Worked example:** the drone dents a parked car and the repair costs $650. That is over $500, so it must be reported within 10 days. A $400 repair needs no report.

## 6. Waivers (UA.I.D)

A waiver request needs a **complete description** of the operation and a case for why it can be done safely ([§107.200](https://www.ecfr.gov/current/title-14/section-107.200)).

**Can be waived** ([§107.205](https://www.ecfr.gov/current/title-14/section-107.205)):

- 107.25 moving vehicle or aircraft
- 107.29(a)(2) and (b) anti-collision lighting
- 107.31 visual line of sight
- 107.33 visual observer
- 107.35 more than one aircraft
- 107.37(a) yielding right of way
- 107.39 flight over people
- 107.41 certain airspace
- 107.51 operating limits
- 107.145 flight over moving vehicles

Waivers of 107.25 and 107.31 will **not** allow carrying another person's property for hire.

**Memory hook:** hazardous materials, careless operation, drugs and alcohol, and the certificate rules can **never** be waived.

## 7. Flying over people (UA.I.E)

Flight over a person is allowed when that person is **directly participating**, is **under a covered structure or in a stationary vehicle**, or the aircraft meets one of four categories ([§107.39](https://www.ecfr.gov/current/title-14/section-107.39)).

| Category | The aircraft | Operating limits | Source |
|---|---|---|---|
| 1 | **0.55 lb or less** including everything attached; no exposed rotating parts that could cut skin | Sustained flight over an open-air crowd only with Remote ID | [§107.110](https://www.ecfr.gov/current/title-14/section-107.110) |
| 2 | Injury no worse than **11 ft-lb** impact; no cutting parts; no safety defects; manufacturer's declaration and label | Same crowd rule as Category 1 | [§§107.115–120](https://www.ecfr.gov/current/title-14/section-107.120) |
| 3 | Injury no worse than **25 ft-lb**; other requirements as Category 2 | **Never** over open-air crowds. Over people only at a closed or restricted-access site with everyone notified, **or** without sustained flight over anyone not participating or protected | [§§107.125–130](https://www.ecfr.gov/current/title-14/section-107.130) |
| 4 | Part 21 **airworthiness certificate**; its flight manual doesn't prohibit flight over people | Follow its operating limits; same crowd rule; keep maintenance records | [§107.140](https://www.ecfr.gov/current/title-14/section-107.140) |

- A damaged or missing Category 2 or 3 label must be replaced before flying over people ([§107.135](https://www.ecfr.gov/current/title-14/section-107.135)).
- The categories don't change at night; the night rules still apply (AC 107-2A ¶8.14).
- **Declarations and means of compliance** (Categories 2 and 3): a manufacturer, or a person who builds their own aircraft, shows the impact and exposed-parts limits are met using an FAA-accepted **means of compliance**, then files a **declaration of compliance**. The manufacturer must give the remote pilot **operating instructions**. If the FAA rescinds the declaration, or the aircraft is **modified** so it no longer meets it, it can't fly over people in that category (§§107.120–107.165; AC 107-2A ¶¶8.3.5, 8.8–8.12). An aircraft that qualifies for more than one category must meet the rules of the category it is flown under. †
- **Moving vehicles** ([§107.145](https://www.ecfr.gov/current/title-14/section-107.145)): Categories 1–3 must either stay within a closed or restricted-access site with everyone inside notified, or avoid sustained flight over moving vehicles. Category 4 needs a flight manual that allows it.

## 8. Remote ID (UA.I.F)

Required since **16 September 2023** for any aircraft that is, or must be, registered ([Part 89](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-89)).

| Option | How it works | Source |
|---|---|---|
| **Standard Remote ID** | Built into the aircraft. Broadcasts from takeoff to shutdown; if it stops, land as soon as practicable | [§89.110](https://www.ecfr.gov/current/title-14/section-89.110) |
| **Broadcast module** | Add-on. Same broadcast rule, **plus** the pilot keeps visual line of sight at all times and checks the module works before flight | [§89.115(a)](https://www.ecfr.gov/current/title-14/section-89.115) |
| **FRIA** | No broadcast. Aircraft and pilot stay inside an FAA-recognized identification area, within visual line of sight | [§89.115(b)](https://www.ecfr.gov/current/title-14/section-89.115) |

What each one broadcasts:

- **Standard** ([§89.305](https://www.ecfr.gov/current/title-14/section-89.305)): ID (serial number or session ID), **control station** position and altitude, aircraft position and altitude, velocity, time mark, **emergency status**.
- **Module** ([§89.315](https://www.ecfr.gov/current/title-14/section-89.315)): module serial number, aircraft position and altitude, velocity, **takeoff** position and altitude, time mark.

**Memory hook:** standard sends the **pilot's** location; a module sends the **takeoff** location. ADS-B Out can't be used for Remote ID ([§89.125](https://www.ecfr.gov/current/title-14/section-89.125)).

## Must-know summary

- 400 ft AGL (or 400 ft above a structure within 400 ft of it), 87 kt, 3 SM, 500 below / 2,000 horizontal from clouds.
- Twilight and night: anti-collision light visible 3 SM. Night also needs post-April 2021 training.
- Age 16; recurrent every 24 months; report accidents in 10 days (serious injury, unconsciousness, or over $500 damage).
- Hazmat, carelessness, alcohol and drugs can't be waived.
- Over people: Cat 1 ≤ 0.55 lb, Cat 2 11 ft-lb, Cat 3 25 ft-lb and never over crowds, Cat 4 airworthiness certificate.
- Standard Remote ID sends the pilot's location; a module sends the takeoff location.

## Check yourself

Answer each one aloud before opening it.

<details><summary>Can the drone fly 30 minutes after sunset without an anti-collision light?</summary>

**No.** That is still civil twilight, which needs a light visible for 3 SM.

</details>

<details><summary>A drone is 300 ft from a 250 ft building. What is the highest it may fly?</summary>

It is within 400 ft of the structure, so up to 250 + 400 = **650 ft AGL**.

</details>

<details><summary>In an emergency the PIC climbs above 400 ft to avoid a crash. When is a written report due?</summary>

**Only if the FAA asks** for one.

</details>

<details><summary>Which over-people category can never fly over an open-air crowd?</summary>

**Category 3.**

</details>

<details><summary>Which Remote ID option broadcasts the takeoff location instead of the pilot's location?</summary>

A **broadcast module**.

</details>

**Related cards:** [anki/01-regulations/cards.yaml](../anki/01-regulations/cards.yaml).
