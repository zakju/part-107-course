# Loading and performance

ACS Area IV, task UA.IV.A. Read this before the cards in [anki/04-loading-performance/](../anki/04-loading-performance/).

**After this lesson you can:** explain how the center of gravity and extra weight change handling, use the load factor chart to find the load on the airframe in a turn, and say what reduces performance.

This is the smallest area, but its load factor chart is a common source of questions that use the testing supplement.

Primary sources: [Remote Pilot Study Guide](https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf) ch. 4 (pp. 29–33) and ch. 8 (pp. 43–44) · [PHAK](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak) (weight and balance, aircraft performance) · [Testing Supplement FAA-CT-8080-2H](https://www.faa.gov/training_testing/testing/supplements) (load factor chart)

## 1. Center of gravity and weight (UA.IV.A K1)

- The **center of gravity (CG)** is the balance point. Moving it changes stability and control.
- **CG forward** of the center of pressure (where lift acts): the aircraft tends to pitch **nose down**. Center of pressure forward of the CG: **nose up** (p. 29).
- Payloads and cameras must be secured and must not affect flight characteristics or control ([§107.49(e)](https://www.ecfr.gov/current/title-14/section-107.49)).
- **Loading changes during flight** (a dropped payload, fuel or a shifting load) move the CG too, so handling can change in the air as well as on the ground.

**Overweight effects** (p. 33):

- higher takeoff speed and longer takeoff run
- slower climb
- shorter range and flight time
- longer landing roll

For a multirotor, that means **a weaker climb, shorter flight time, and more strain on motors and batteries**.

## 2. Load factor (UA.IV.A K1)

**Load factor** is the total load on the structure divided by the aircraft's weight, in **G**. A load factor of 3 means the structure carries three times the aircraft's weight (p. 30). A turn adds load, and past about 45° of bank the load climbs steeply.

![Load factor against bank angle: 1 G level, 2 G at 60 degrees, 5.76 G at 80 degrees](images/load-factor.svg)

| Bank (level, coordinated turn) | Load factor |
|---|---|
| 0° | 1 G |
| **60°** | **2 G** |
| ~72° | 3 G |
| 80° | 5.76 G |

Source: study guide pp. 31–32.

**Worked example (typical test question):** a 33 lb aircraft in a level 60° bank. Read 2 G from the chart, then multiply: 33 × 2 = **66 lb** of load on the structure.

**Stall speed** rises with the square root of the load factor. A 50 kt stall speed at 4 G becomes 50 × √4 = **100 kt** (p. 31).

## 3. Performance (UA.IV.A K2)

- Air is less dense at **higher temperature, higher altitude and higher humidity**. Less dense air means less lift and thrust (p. 43; see [density altitude](03-weather.md#4-density-altitude-hot-high-and-humid-uaiiib-k1a)). Humidity usually contributes, but isn't usually the main factor.
- Manufacturers don't publish performance data in a standard form. If there is none, use data from other operators of the same model (p. 43).
- Before flight, confirm there is **enough battery** for the planned flight ([§107.49(d)](https://www.ecfr.gov/current/title-14/section-107.49)), using the manufacturer's power tables or the low-battery alert (AC 107-2A ¶5.11.1).

## Must-know summary

- CG forward = nose down. Secure every payload.
- Overweight = slower climb, shorter flights, more strain.
- 60° bank = 2 G. Total load = weight × load factor.
- Stall speed × √(load factor).
- Hot, high, humid = less performance.

## Check yourself

Answer each one aloud before opening it.

<details><summary>A 20 lb aircraft turns in a level 60° bank. What load must the structure carry?</summary>

60° = 2 G, so 20 × 2 = **40 lb**.

</details>

<details><summary>What happens to load factor between 60° and 80° of bank?</summary>

It nearly **triples**, from 2 G to 5.76 G.

</details>

<details><summary>A camera mount shifts the CG forward. Which way does the aircraft tend to pitch?</summary>

**Nose down.**

</details>

<details><summary>Name two effects of flying overweight.</summary>

Any two of: **slower climb, shorter flight time and range, more motor and battery strain**.

</details>

<details><summary>A drone stalls at 30 kt in level flight. What is its stall speed at 4 G?</summary>

30 × √4 = **60 kt**.

</details>

**Related cards:** [anki/04-loading-performance/cards.yaml](../anki/04-loading-performance/cards.yaml).
