# 03 — Weather (ACS Area III)

Covers ACS tasks UA.III.A–B. Decoding METARs and TAFs is a skill: practise on many real reports from [aviationweather.gov](https://aviationweather.gov), not just one example.

Primary sources: [Remote Pilot Study Guide](https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf) chs. 3–4 (pp. 15–28) · [PHAK Ch. 13 Weather Services](https://www.faa.gov/sites/faa.gov/files/15_phak_ch13.pdf) · Aviation Weather Handbook (FAA-H-8083-28)

---

## 1. Sources of weather — UA.III.A

- **METAR:** routine hourly observation. **SPECI** = special report when conditions change rapidly.
- **TAF:** forecast for about a **5 SM radius** around an airport. Valid **24 or 30 hours**; issued at **00, 06, 12 and 18Z**.
- **ASOS/AWOS:** automated stations. They **don't report clouds above 12,000 ft**.
- **Briefings:** Flight Service at 1-800-WX-BRIEF; NOAA aviation weather products.

Sources: study guide pp. 15–19; PHAK pp. 13-2 to 13-9.

---

## 2. Decoding a METAR — UA.III.A K2

Example: `METAR KGGG 161753Z AUTO 14021G26KT 3/4SM +TSRA BR BKN008 OVC012CB 18/17 A2970 RMK PRESFR`

| Element | Example | Meaning |
|---|---|---|
| Type | `METAR` / `SPECI` | Routine / special |
| Station | `KGGG` | ICAO ID. K = lower 48, PA = Alaska, PH = Hawaii |
| Date/time | `161753Z` | 16th day, 1753 **UTC (Zulu)** |
| Modifier | `AUTO` / `COR` | Automated / corrected |
| Wind | `14021G26KT` | From 140° **true**, 21 kt, gusting 26. `VRB` = variable; `180V240` = varying between |
| Visibility | `3/4SM` | Statute miles |
| Weather | `+TSRA BR` | Heavy thunderstorm with rain, mist |
| Sky | `BKN008 OVC012CB` | Broken at 800 ft, overcast at 1,200 ft with cumulonimbus. Heights are in **hundreds of feet AGL** |
| Temp/dew point | `18/17` | °C. `M` = minus |
| Altimeter | `A2970` | 29.70 inHg |
| Remarks | `RMK PRESFR` | Pressure falling rapidly |

### Sky cover (PHAK p. 13-7)
| Code | Coverage |
|---|---|
| SKC / CLR | Clear |
| FEW | 1/8–2/8 |
| SCT | 3/8–4/8 |
| **BKN** | **5/8–7/8** |
| **OVC** | **8/8** |
| VV | Vertical visibility into an obscuration (indefinite ceiling) |

**Ceiling** = lowest **broken or overcast** layer, or vertical visibility (study guide p. 28). FEW and SCT layers are never the ceiling.

### Weather codes (PHAK pp. 13-6 to 13-7)
- Intensity: `-` light, no sign = moderate, `+` heavy.
- `VC` = vicinity, 5–10 miles from the airport.
- Common codes: RA rain · SN snow · DZ drizzle · BR mist · FG fog · HZ haze · TS thunderstorm · SH showers · FZ freezing.

---

## 3. Decoding a TAF — UA.III.A K3

| Element | Meaning |
|---|---|
| `TAF` / `TAF AMD` | Routine / amended |
| Valid period `0812/0912` | Day 08 at 12Z to day 09 at 12Z |
| `P6SM` | Visibility **more than 6 SM** |
| `FM` | **From**: rapid, significant change, usually within an hour |
| `TEMPO` | Temporary fluctuations lasting **less than 1 hour** |
| `PROB30` | 30% chance of thunderstorms or precipitation. Not used in the first 6 hours |

Only **CB** cloud type is forecast in a TAF (study guide pp. 18–19).

---

## 4. Effects of weather on performance — UA.III.B

### Density altitude (K1a)
- **High density altitude = thinner air = worse performance**: less lift and thrust, shorter battery life.
- Caused by **high elevation, low pressure, high temperature, high humidity**.
- Humid air is **less** dense than dry air (study guide pp. 21–22, 43).

### Wind and turbulence (K1b)
- Obstructions (buildings, trees, terrain) cause gusty, rapidly changing wind.
- Mountain winds **above 25 kt** suggest turbulence; **above 40 kt** across a barrier, use caution (pp. 23, 26).
- **Wind shear:** sudden change in wind speed or direction over a short distance; most dangerous near the ground. Causes: fronts, thunderstorms, inversions, upper winds over 25 kt (p. 23).
- **Microburst:** about **1–2 miles** across, ~1,000 ft deep, lasts **5–15 minutes**, downdrafts up to **6,000 fpm** (p. 24).

### Stability and air masses (K1c–d)
| Stable air | Unstable air |
|---|---|
| Stratiform clouds and fog | Cumuliform clouds |
| Continuous precipitation | Showery precipitation |
| Smooth air | Turbulence |
| Fair to poor visibility (haze, smoke) | Good visibility outside showers |

Sources: study guide pp. 24–26.

- **Inversion:** temperature rises with altitude, trapping haze and moisture and lowering visibility. Surface inversions form on clear, cool nights.
- **Front:** boundary between air masses, with quick changes in temperature, humidity and wind.

### Moisture, clouds and fog (K1i–j)
- **Dew point** = temperature at which air is saturated. A small temperature–dew point spread means fog or low clouds are likely.
- Four ways air saturates: warm air over a cold surface, mixing of cold and warm air, nighttime cooling, lifting (p. 25).
- **Frost** disrupts airflow, reduces lift and increases drag. Remove it before flight (p. 25).

### Thunderstorms (K1e–h, K1k)
Ingredients: moisture, unstable air, and a lifting force (heating, fronts, terrain).

| Stage | Characteristic |
|---|---|
| **Cumulus** | **Updrafts** only; growth can exceed 3,000 fpm |
| **Mature** | Updrafts **and** downdrafts; precipitation begins; all hazards peak (gust front, hail, lightning, tornadoes) |
| **Dissipating** | **Downdrafts** dominate |

Don't fly near rapidly building cumulus (study guide pp. 26–27).

### Icing (K1g)
Needs **visible moisture** and an aircraft surface at **0 °C or colder** (p. 26).
