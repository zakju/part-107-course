# Weather

Read this before the cards in [03-weather/](../03-weather/). Detail and every primary-source link are in [research/03-weather.md](../research/03-weather.md).

**After this lesson you can:** decode a METAR and a TAF, find the ceiling, explain why hot, high and humid air hurts performance, tell stable from unstable air, and name the stages of a thunderstorm.

## 1. Where weather reports come from

- **METAR:** the routine hourly observation at an airport. **SPECI** is a special report issued when conditions change quickly.
- **TAF:** the forecast for about **5 SM** around an airport, valid **24 or 30 hours**.
- **ASOS/AWOS:** automated stations. They don't report clouds above 12,000 ft.

## 2. Decoding a METAR

Read it left to right. The order never changes.

![A METAR string with each group underlined and explained](images/metar.svg)

Three traps the test likes:

- **Times are UTC (Zulu)**, not local time.
- **Wind direction is true**, and it is where the wind blows **from**.
- **Cloud heights are AGL, in hundreds of feet.** `BKN008` = 800 ft.

### Sky cover and the ceiling

| Code | Sky covered |
|---|---|
| SKC / CLR | Clear |
| FEW | 1/8 to 2/8 |
| SCT | 3/8 to 4/8 |
| **BKN** | **5/8 to 7/8** |
| **OVC** | **8/8** |
| VV | Sky hidden (vertical visibility into fog, smoke and so on) |

The **ceiling** is the lowest **BKN or OVC** layer, or VV. FEW and SCT never count.

**Worked example:** `FEW005 SCT015 BKN030 OVC050`. The FEW and SCT layers don't count, so the ceiling is **3,000 ft AGL**.

### Weather codes

`-` light, no sign moderate, `+` heavy. `VC` = in the vicinity (5–10 miles). RA rain · SN snow · DZ drizzle · BR mist · FG fog · HZ haze · TS thunderstorm · SH showers · FZ freezing.

## 3. Decoding a TAF

A TAF uses the same codes plus a few of its own:

| Code | Meaning |
|---|---|
| `0812/0912` | Valid from the 8th at 12Z to the 9th at 12Z |
| `P6SM` | Visibility **more than 6 SM** |
| `FM1500` | **From** 15Z: a fast, lasting change |
| `TEMPO` | Temporary changes, each lasting **under 1 hour** |
| `PROB30` | 30% chance of thunderstorms or precipitation |

The only cloud type a TAF forecasts is **CB** (cumulonimbus).

## 4. Density altitude: hot, high and humid

Thin air gives less lift and thrust and drains the battery faster. Air gets thinner when it is:

- **hot** (high temperature),
- **high** (high elevation or low pressure),
- **humid** (moist air is *lighter* than dry air).

All three raise the **density altitude** and reduce performance. Humidity counts, but usually less than temperature and elevation.

## 5. Stable and unstable air

| Stable air | Unstable air |
|---|---|
| Flat, layered (stratus) clouds and fog | Puffy, towering (cumulus) clouds |
| Steady, continuous precipitation | Showers |
| Smooth air | Turbulence |
| Poor visibility (haze, smoke) | Good visibility outside showers |

An **inversion** (temperature rising with height) is very stable. It traps haze and lowers visibility, and often forms near the ground on clear, cool nights.

## 6. Thunderstorms, wind shear and microbursts

A thunderstorm needs **moisture, unstable air and a lifting force** (heating, a front or terrain).

![Three stages: cumulus with updrafts only, mature with both and rain, dissipating with downdrafts only](images/thunderstorm.svg)

- The **mature** stage is the most dangerous: rain begins and gusts, hail, lightning and tornadoes peak.
- **Microburst:** a violent downdraft about **1–2 miles** across, lasting **5–15 minutes**, with downdrafts up to 6,000 ft per minute.
- **Wind shear** is a sudden change in wind speed or direction over a short distance. It is most dangerous near the ground.
- Buildings, trees and terrain make wind gusty and unpredictable near the surface.

## 7. Fog, frost and ice

- **Dew point** is the temperature at which the air is saturated. When the temperature and dew point are close (for example `18/17`), expect **fog or low clouds**.
- **Frost** spoils airflow over wings and propellers. Remove it before flight.
- **Icing** needs **visible moisture** and a surface at **0 °C or colder**.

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

**Related cards:** [03-weather/cards.yaml](../03-weather/cards.yaml).
**Sources:** [research/03-weather.md](../research/03-weather.md), sections 1–4, citing the Remote Pilot Study Guide chs. 3–4 and PHAK Ch. 13. The METAR in the diagram is the example decoded there.
