# METAR and TAF trainer

Practice for ACS Area III, task UA.III.A (K2, K3): decode weather reports until it is automatic. Read [the weather lesson](../lessons/03-weather.md#2-decoding-a-metar-uaiiia-k2) first.

<div id="metar-trainer" class="wxt" markdown="0">
<p><strong>The trainer needs JavaScript.</strong> Open this page on the <a href="https://zakju.github.io/part-107-course/practice/metar-taf/">course website</a>.</p>
</div>

## How to use it

1. Pick **METAR** or **TAF** and decode the report on screen. Clicking into a question highlights the groups it is about.
2. Press **Check**. Each answer is marked with an explanation, and the full decode of every group appears below the questions.
3. Press **New report** for another one. Practice reports are made up, so the supply never runs out. They follow the real format but are not real weather.
4. For real reports, press **Use a real report**, open an airport's reports on [aviationweather.gov](https://aviationweather.gov/data/metar/) and paste one in. Real reports may contain groups the trainer doesn't decode, such as some remarks; these are marked in the table.

The trainer is practice, not a question bank: every question is built from the report in front of you, so the skill being trained is reading the report.

## What it checks

| Report | Questions |
|---|---|
| METAR | Day and time (UTC), wind direction (true), speed and gusts, visibility and the 3 SM minimum, each weather group, the ceiling, cloud types (CB, TCU), the temperature and dew point spread, the altimeter setting |
| TAF | The valid period, the prevailing visibility, ceiling and wind at a given hour, whether a TEMPO or PROB group applies then, what each change group (FM, TEMPO, BECMG, PROB) means, the lowest ceiling anywhere in the forecast, and thunderstorms |

The trainer accepts visibility as `1 1/2`, `1.5` or `P6` (more than 6), and a ceiling of `none` when no layer is broken, overcast or an obscuration (VV).

## Sources

Code meanings and rules follow the sources of [the weather lesson](../lessons/03-weather.md): [PHAK Ch. 13 Weather Services](https://www.faa.gov/sites/faa.gov/files/15_phak_ch13.pdf), the [Remote Pilot Study Guide](https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf) chs. 3–4 and the [Aviation Weather Handbook (FAA-H-8083-28)](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation). The 3 SM visibility minimum is [14 CFR 107.51(c)](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51). Real reports come from the [NOAA Aviation Weather Center](https://aviationweather.gov).

The trainer is the script [metar-trainer.js](metar-trainer.js), which runs entirely in the browser and sends nothing anywhere.
