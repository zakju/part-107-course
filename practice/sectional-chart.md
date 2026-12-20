# Sectional chart trainer

Practice for ACS Area II, tasks UA.II.A and UA.II.B, and Area V, task UA.V.B (K6): read a sectional chart until airspace, data blocks and obstacles jump out. Read [the airspace lesson](../lessons/02-airspace.md#2-reading-the-labels-uaiia-uavb-k6) first.

<div id="sectional-trainer" class="sct" data-charts="../charts/" markdown="0">
<p><strong>The trainer needs JavaScript.</strong> Open this page on the <a href="https://zakju.github.io/part-107-course/practice/sectional-chart/">course website</a>.</p>
</div>

## How to use it

1. Pick a chart. Drag to pan; scroll, pinch or use **+** and **−** to zoom; **Full screen** gives the chart the whole window.
2. Pick a mode:
    - **Explore:** tap any outlined item to read what it is and how to decode it.
    - **Find it:** the trainer names something (an airport's data block, a Class D ceiling, an obstacle) and you tap it on the chart.
    - **Identify:** the trainer outlines something and you say what kind of item it is.
    - **Questions:** test-style questions about the chart, answered by reading it. The trainer zooms to the right spot, then outlines what the answer comes from.
    - **Legend:** chart symbols on their own, redrawn from the Chart Users' Guide, with a sheet of all of them.
3. Typed answers ignore commas and units, so `1,200`, `1200` and `1200 ft` are all accepted.

The charts are the sectional excerpts from the FAA's testing supplement, the book handed out at the test, including its numbered **area** markers that test questions refer to. Their frequencies and data are as printed in the 2018 supplement and may differ from current charts. Since 26 October 2026 the test can also show current chart excerpts ([sources](../docs/sources.md#test-changes-to-track)), so practise on current [VFR charts](https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/vfr/) as well.

The trainer is practice, not a question bank: the questions are written for these figures, and every answer comes from reading the chart in front of you.

## What it covers

| Chart | Practice |
|---|---|
| Figure 20: Norfolk and Elizabeth City | Class C altitudes, Class D ceilings, towered and non-towered data blocks, part-time towers, obstacles, MEF, caution notes, warning and restricted areas |
| Figure 21: Minot and Garrison | Class D and Class E surface areas, the 700 ft Class E floor, Class G, obstacles under construction, wind turbines, terrain and contours, MOAs and military training routes |
| Figure 25: Dallas-Fort Worth | Class B floors and ceilings, the Mode C veil, Class D under Class B, data blocks, tall towers |
| Legend | 29 symbols: airports, radio aids, airspace boundaries, special use airspace, obstacles, MEF and hazards |

## Sources

The charts are Figures 20, 21 and 25 of the [Airman Knowledge Testing Supplement (FAA-CT-8080-2H)](https://www.faa.gov/training_testing/testing/supplements), a U.S. government work. Symbol meanings follow the [Aeronautical Chart Users' Guide](https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/); authorization rules follow [14 CFR 107.41](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.41) and [107.45](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.45); other references are cited in each explanation and listed in [sources](../docs/sources.md).

The trainer is the script [sectional-trainer.js](sectional-trainer.js) with the chart data in [sectional-figures.js](sectional-figures.js). It runs entirely in the browser and sends nothing anywhere.
