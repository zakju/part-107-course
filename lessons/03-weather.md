# Weather

ACS Area III, tasks UA.III.A–B. Read this before the cards in [anki/03-weather/](../anki/03-weather/).

**After this lesson you can:** decode a METAR and a TAF, find the ceiling, explain why hot, high and humid air hurts performance, tell stable from unstable air, and name the stages of a thunderstorm.

Decoding reports is a skill: practise on many reports, not one example. The [METAR and TAF trainer](../practice/metar-taf.md) checks each decode, with practice reports or real ones from [aviationweather.gov](https://aviationweather.gov).

Primary sources: [Remote Pilot Study Guide](https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf) chs. 3–4 (pp. 15–28) · [PHAK Ch. 13 Weather Services](https://www.faa.gov/sites/faa.gov/files/15_phak_ch13.pdf) · Aviation Weather Handbook (FAA-H-8083-28)

## 1. Where weather reports come from (UA.III.A)

- **METAR:** the routine hourly observation at an airport. **SPECI** is a special report issued when conditions change quickly.
- **TAF:** the forecast for about a **5 SM** radius around an airport, valid **24 or 30 hours**, issued at **00, 06, 12 and 18Z**.
- **ASOS/AWOS:** automated stations. They **don't report clouds above 12,000 ft**.
- **Briefings:** Flight Service at 1-800-WX-BRIEF, and NOAA aviation weather products.
- **Weather charts** show the big picture: the surface analysis chart shows fronts and pressure systems, and prognostic charts forecast them (PHAK, FAA-H-8083-25C, pp. 13-13 to 13-15). Radar shows where precipitation and storms are now.

Sources: study guide pp. 15–19; PHAK pp. 13-2 to 13-9.

## 2. Decoding a METAR (UA.III.A K2)

Read it left to right. The order never changes.

![A METAR string with each group underlined and explained](images/metar.svg)

| Group | Example | Meaning |
|---|---|---|
| Type | `METAR` / `SPECI` | Routine / special |
| Station | `KGGG` | ICAO code. K = lower 48, PA = Alaska, PH = Hawaii |
| Date and time | `161753Z` | 16th day, 17:53 **UTC (Zulu)** |
| Modifier | `AUTO` / `COR` | Automated / corrected |
| Wind | `14021G26KT` | From 140° **true**, 21 kt, gusting 26. `VRB` = variable; `180V240` = varying between 180° and 240° |
| Visibility | `3/4SM` | Statute miles |
| Weather | `+TSRA BR` | Heavy thunderstorm with rain, mist |
| Sky | `BKN008 OVC012CB` | Broken at 800 ft, overcast at 1,200 ft with cumulonimbus. Heights are **hundreds of feet AGL** |
| Temperature / dew point | `18/17` | °C. `M` = minus |
| Altimeter | `A2970` | 29.70 inHg |
| Remarks | `RMK PRESFR` | Pressure falling rapidly |

Three traps the test likes: times are **UTC**, wind is **true** and is where it blows **from**, and cloud heights are **AGL**.

### Sky cover and the ceiling (PHAK p. 13-7)

| Code | Sky covered |
|---|---|
| SKC / CLR | Clear |
| FEW | 1/8 to 2/8 |
| SCT | 3/8 to 4/8 |
| **BKN** | **5/8 to 7/8** |
| **OVC** | **8/8** |
| VV | Sky hidden: vertical visibility into fog, smoke and so on (indefinite ceiling) |

The **ceiling** is the lowest **BKN or OVC** layer, or VV (study guide p. 28). FEW and SCT never count.

**Worked example:** `FEW005 SCT015 BKN030 OVC050`. The FEW and SCT layers don't count, so the ceiling is **3,000 ft AGL**.

### Weather codes (PHAK pp. 13-6 to 13-7)

`-` light, no sign moderate, `+` heavy. `VC` = in the vicinity, 5–10 miles from the airport. RA rain · SN snow · DZ drizzle · BR mist · FG fog · HZ haze · TS thunderstorm · SH showers · FZ freezing.

## 3. Decoding a TAF (UA.III.A K3)

A TAF uses the same codes plus a few of its own:

| Code | Meaning |
|---|---|
| `TAF` / `TAF AMD` | Routine / amended |
| `0812/0912` | Valid from the 8th at 12Z to the 9th at 12Z |
| `P6SM` | Visibility **more than 6 SM** |
| `FM1500` | **From** 15Z: a fast, significant change, usually within an hour |
| `TEMPO` | Temporary changes, each lasting **under 1 hour** |
| `PROB30` | 30% chance of thunderstorms or precipitation; not used in the first 6 hours |

The only cloud type a TAF forecasts is **CB** (cumulonimbus). Source: study guide pp. 18–19.

## 4. Density altitude: hot, high and humid (UA.III.B K1a)

Thin air gives less lift and thrust and drains the battery faster. Air gets thinner when it is:

- **hot** (high temperature),
- **high** (high elevation or low pressure),
- **humid** (moist air is *lighter* than dry air).

All three raise the **density altitude** and reduce performance. Humidity counts, but is usually not the main factor (study guide pp. 21–22, 43).

## 5. Wind and turbulence (UA.III.B K1b)

- Buildings, trees and terrain make wind gusty and quickly changing near the surface.
- Mountain winds **above 25 kt** suggest turbulence; **above 40 kt** across a ridge, use caution (pp. 23, 26).
- **Wind shear** is a sudden change in wind speed or direction over a short distance, most dangerous near the ground. Causes: fronts, thunderstorms, inversions, and upper winds over 25 kt (p. 23).
- **Microburst:** a violent downdraft about **1–2 miles** across and about 1,000 ft deep, lasting **5–15 minutes**, with downdrafts up to **6,000 ft per minute** (p. 24).

## 6. Stable and unstable air (UA.III.B K1c–d)

| Stable air | Unstable air |
|---|---|
| Flat, layered (stratus) clouds and fog | Puffy, towering (cumulus) clouds |
| Steady, continuous precipitation | Showers |
| Smooth air | Turbulence |
| Fair to poor visibility (haze, smoke) | Good visibility outside showers |

Sources: study guide pp. 24–26.

- An **inversion** (temperature rising with height) is very stable. It traps haze and moisture and lowers visibility. Surface inversions form on clear, cool nights.
- A **front** is the boundary between two air masses, with quick changes in temperature, humidity and wind.

## 7. Thunderstorms (UA.III.B K1e–h, K1k)

A thunderstorm needs **moisture, unstable air and a lifting force** (heating, a front or terrain).

![Three stages: cumulus with updrafts only, mature with both and rain, dissipating with downdrafts only](images/thunderstorm.svg)

| Stage | What happens |
|---|---|
| **Cumulus** | **Updrafts** only, which can exceed 3,000 ft per minute |
| **Mature** | Updrafts **and** downdrafts; rain begins; gust front, hail, lightning and tornadoes peak |
| **Dissipating** | **Downdrafts** dominate |

Don't fly near rapidly building cumulus clouds (study guide pp. 26–27). Thunderstorms can produce large hail, damaging lightning and tornadoes (study guide p. 25), and hail can fall in clear air several miles from the storm clouds (PHAK, FAA-H-8083-25C, p. 12-25).

## 8. Fog, frost and ice (UA.III.B K1g, K1i–j)

- **Dew point** is the temperature at which the air is saturated. When temperature and dew point are close (for example `18/17`), expect **fog or low clouds**.
- Air becomes saturated in four ways: warm air over a cold surface, cold and warm air mixing, cooling at night, and lifting (p. 25).
- **Frost** spoils airflow, reducing lift and adding drag. Remove it before flight (p. 25).
- **Icing** needs **visible moisture** and a surface at **0 °C or colder** (p. 26).

## Must-know summary

- METAR times are UTC; wind is true and "from"; clouds are hundreds of feet AGL.
- Ceiling = lowest BKN, OVC or VV. Never FEW or SCT.
- TAF: FM = lasting change, TEMPO = under an hour, P6SM = over 6 miles, only CB clouds forecast.
- Hot, high, humid = high density altitude = worse performance.
- Stable: stratus, steady rain, smooth, hazy. Unstable: cumulus, showers, bumpy, clear.
- Thunderstorm stages: cumulus (up), mature (up and down, worst), dissipating (down).
- Small temperature–dew point spread = fog.

## Check yourself

Answer each one aloud before opening it.

<details><summary>What is the ceiling in `SCT008 BKN020 OVC035`?</summary>

**2,000 ft AGL**, the lowest broken layer. SCT doesn't count.

</details>

<details><summary>Decode `27015G25KT`.</summary>

Wind **from 270° true at 15 kt, gusting 25 kt**.

</details>

<details><summary>A report shows `22/21`. What should the pilot expect?</summary>

The temperature and dew point are only 1 °C apart, so **fog or low clouds** are likely.

</details>

<details><summary>Does humid air improve or hurt drone performance?</summary>

It **hurts**. Humid air is less dense, which raises density altitude.

</details>

<details><summary>Which thunderstorm stage has only updrafts?</summary>

The **cumulus** stage.

</details>

**Related cards:** [anki/03-weather/cards.yaml](../anki/03-weather/cards.yaml).
