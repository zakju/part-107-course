# Loading and performance

Read this before the cards in [04-loading-performance/](../04-loading-performance/). Detail and every primary-source link are in [research/04-loading-performance.md](../research/04-loading-performance.md).

**After this lesson you can:** explain how the center of gravity and extra weight change handling, use the load factor chart to find the load on the airframe in a turn, and say what reduces performance.

This is the smallest area, but its load factor chart shows up in questions that use the testing supplement.

## 1. Center of gravity and weight

- The **center of gravity (CG)** is the balance point. A payload that shifts the CG changes stability and control, so it must be secured and must not affect handling (§107.49).
- **CG forward** of the center of pressure (where lift acts): the aircraft tends to pitch **nose down**.
- **Too heavy** means a slower climb, shorter flight time and range, and more strain on motors and batteries. On a fixed-wing aircraft it also means a longer takeoff and landing.

## 2. Load factor

**Load factor** is the total load on the structure divided by the aircraft's weight, in **G**. A turn adds load, and past about 45° of bank the load climbs steeply.

![Load factor against bank angle: 1 G level, 2 G at 60 degrees, 5.76 G at 80 degrees](images/load-factor.svg)

| Bank | Load factor |
|---|---|
| 0° | 1 G |
| **60°** | **2 G** |
| 80° | 5.76 G |

**Worked example (typical test question):** a 33 lb aircraft in a level 60° bank. Read 2 G from the chart, then multiply: 33 × 2 = **66 lb** of load on the structure.

**Stall speed** rises with the square root of the load factor. A 50 kt stall speed at 4 G becomes 50 × √4 = **100 kt**.

## 3. Performance

- Air is less dense at **higher temperature, higher altitude and higher humidity**. Less dense air means less lift and thrust (see [density altitude](03-weather.md#4-density-altitude-hot-high-and-humid)).
- Manufacturers don't publish performance data in a standard form. If there is none, use data from other operators of the same model.
- Before flight, confirm there is **enough battery** for the planned flight (§107.49).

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

**Related cards:** [04-loading-performance/cards.yaml](../04-loading-performance/cards.yaml).
**Sources:** [research/04-loading-performance.md](../research/04-loading-performance.md), sections 1–3, citing the Remote Pilot Study Guide chs. 4 and 8 and the testing supplement's load factor chart.
